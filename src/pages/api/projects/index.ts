import type { NextApiRequest, NextApiResponse } from 'next';
import { withAuth } from '@/lib/auth/middleware';
import { getAllProjects, saveProject, generateProjectId } from '@/lib/storage/projects';
import { createPostgresContainer, generatePassword } from '@/lib/db/docker';
import type { Project } from '@/lib/utils/types';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const projects = await getAllProjects();
      return res.status(200).json(projects);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, region = 'us-east-1' } = req.body;

      if (!name) {
        return res.status(400).json({ error: 'Project name is required' });
      }

      const projectId = generateProjectId();
      const password = generatePassword();

      // Create Docker container
      const dbConfig = await createPostgresContainer({
        projectId,
        projectName: name,
        password,
      });

      const project: Project = {
        id: projectId,
        name,
        region,
        status: 'running',
        createdAt: new Date(),
        database: dbConfig,
      };

      await saveProject(project);

      return res.status(201).json(project);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export default withAuth(handler);



