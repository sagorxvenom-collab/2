import { Pool, PoolClient, QueryResult } from 'pg';

const pools = new Map<string, Pool>();

export interface ConnectionConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

export function getPool(projectId: string, config: ConnectionConfig): Pool {
  if (pools.has(projectId)) {
    return pools.get(projectId)!;
  }

  const pool = new Pool({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: config.database,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });

  // Error handling
  pool.on('error', (err) => {
    console.error(`Unexpected error on pool for project ${projectId}:`, err);
    pools.delete(projectId);
  });

  pools.set(projectId, pool);
  return pool;
}

export async function closePool(projectId: string): Promise<void> {
  const pool = pools.get(projectId);
  if (pool) {
    await pool.end();
    pools.delete(projectId);
  }
}

export async function query(
  projectId: string,
  config: ConnectionConfig,
  text: string,
  params?: any[]
): Promise<QueryResult> {
  const pool = getPool(projectId, config);
  
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (error: any) {
    throw new Error(`Database query failed: ${error.message}`);
  }
}

export async function transaction<T>(
  projectId: string,
  config: ConnectionConfig,
  callback: (client: PoolClient) => Promise<T>
): Promise<T> {
  const pool = getPool(projectId, config);
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function testConnection(config: ConnectionConfig): Promise<boolean> {
  const testPool = new Pool({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: config.database,
    max: 1,
    connectionTimeoutMillis: 5000,
  });

  try {
    await testPool.query('SELECT 1');
    await testPool.end();
    return true;
  } catch (error) {
    try {
      await testPool.end();
    } catch (e) {
      // Ignore
    }
    return false;
  }
}



