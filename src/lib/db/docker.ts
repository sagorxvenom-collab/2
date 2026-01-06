import Docker from 'dockerode';
import crypto from 'crypto';

const docker = new Docker();

export interface DockerPostgresConfig {
  projectId: string;
  projectName: string;
  password: string;
}

export async function createPostgresContainer(config: DockerPostgresConfig) {
  try {
    const containerName = `supabase-db-${config.projectId}`;
    const port = await findAvailablePort();

    // Pull PostgreSQL image if not exists
    try {
      await docker.pull('postgres:15-alpine');
    } catch (error) {
      console.log('Using existing postgres image');
    }

    // Create container
    const container = await docker.createContainer({
      Image: 'postgres:15-alpine',
      name: containerName,
      Env: [
        `POSTGRES_USER=postgres`,
        `POSTGRES_PASSWORD=${config.password}`,
        `POSTGRES_DB=${config.projectName}`,
      ],
      HostConfig: {
        PortBindings: {
          '5432/tcp': [{ HostPort: port.toString() }],
        },
        RestartPolicy: {
          Name: 'unless-stopped',
        },
      },
    });

    await container.start();

    return {
      containerId: container.id,
      host: 'localhost',
      port,
      user: 'postgres',
      password: config.password,
      database: config.projectName,
    };
  } catch (error: any) {
    throw new Error(`Failed to create PostgreSQL container: ${error.message}`);
  }
}

export async function startContainer(containerId: string) {
  try {
    const container = docker.getContainer(containerId);
    const info = await container.inspect();
    
    if (!info.State.Running) {
      await container.start();
    }
    
    return true;
  } catch (error: any) {
    throw new Error(`Failed to start container: ${error.message}`);
  }
}

export async function stopContainer(containerId: string) {
  try {
    const container = docker.getContainer(containerId);
    const info = await container.inspect();
    
    if (info.State.Running) {
      await container.stop();
    }
    
    return true;
  } catch (error: any) {
    throw new Error(`Failed to stop container: ${error.message}`);
  }
}

export async function deleteContainer(containerId: string) {
  try {
    const container = docker.getContainer(containerId);
    
    // Stop if running
    try {
      await container.stop();
    } catch (error) {
      // Container might already be stopped
    }
    
    // Remove container
    await container.remove({ force: true });
    
    return true;
  } catch (error: any) {
    throw new Error(`Failed to delete container: ${error.message}`);
  }
}

export async function getContainerStatus(containerId: string): Promise<'running' | 'stopped' | 'error'> {
  try {
    const container = docker.getContainer(containerId);
    const info = await container.inspect();
    
    return info.State.Running ? 'running' : 'stopped';
  } catch (error) {
    return 'error';
  }
}

async function findAvailablePort(): Promise<number> {
  // Simple port allocation starting from 5433
  const basePort = 5433;
  const maxAttempts = 100;
  
  for (let i = 0; i < maxAttempts; i++) {
    const port = basePort + i;
    const isAvailable = await checkPortAvailable(port);
    if (isAvailable) {
      return port;
    }
  }
  
  throw new Error('No available ports found');
}

async function checkPortAvailable(port: number): Promise<boolean> {
  try {
    const containers = await docker.listContainers();
    
    for (const container of containers) {
      if (container.Ports) {
        for (const portMapping of container.Ports) {
          if (portMapping.PublicPort === port) {
            return false;
          }
        }
      }
    }
    
    return true;
  } catch (error) {
    return false;
  }
}

export function generatePassword(): string {
  return crypto.randomBytes(16).toString('hex');
}



