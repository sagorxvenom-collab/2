import type { NextApiRequest, NextApiResponse } from 'next';
import { withAuth } from '@/lib/auth/middleware';
import { getProject, deleteProject as removeProject } from '@/lib/storage/projects';
import { deleteContainer } from '@/lib/db/docker';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  if (req.method === 'GET') {
    try {
      const project = await getProject(id);

      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }

      return res.status(200).json(project);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const project = await getProject(id);

      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }

      // Delete Docker container
      if (project.database.containerId) {
        await deleteContainer(project.database.containerId);
      }

      // Delete project data
      await removeProject(id);

      return res.status(200).json({ message: 'Project deleted successfully' });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export default withAuth(handler);



