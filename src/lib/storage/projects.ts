import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import type { Project } from '../utils/types';

const PROJECTS_DIR = path.join(process.cwd(), 'data', 'projects');

async function ensureProjectsDir() {
  try {
    await fs.access(PROJECTS_DIR);
  } catch {
    await fs.mkdir(PROJECTS_DIR, { recursive: true });
  }
}

export async function getAllProjects(): Promise<Project[]> {
  await ensureProjectsDir();
  
  try {
    const files = await fs.readdir(PROJECTS_DIR);
    const projects: Project[] = [];

    for (const file of files) {
      if (file.endsWith('.json')) {
        const data = await fs.readFile(path.join(PROJECTS_DIR, file), 'utf-8');
        projects.push(JSON.parse(data));
      }
    }

    return projects.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch {
    return [];
  }
}

export async function getProject(id: string): Promise<Project | null> {
  try {
    const data = await fs.readFile(
      path.join(PROJECTS_DIR, `${id}.json`),
      'utf-8'
    );
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export async function saveProject(project: Project): Promise<void> {
  await ensureProjectsDir();
  await fs.writeFile(
    path.join(PROJECTS_DIR, `${project.id}.json`),
    JSON.stringify(project, null, 2)
  );
}

export async function deleteProject(id: string): Promise<void> {
  try {
    await fs.unlink(path.join(PROJECTS_DIR, `${id}.json`));
  } catch (error) {
    // File might not exist
  }
}

export function generateProjectId(): string {
  return crypto.randomBytes(8).toString('hex');
}



