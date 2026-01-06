import type { NextApiRequest, NextApiResponse } from 'next';
import { withAuth } from '@/lib/auth/middleware';
import { getProject } from '@/lib/storage/projects';
import { getTables } from '@/lib/db/schema';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { projectId } = req.query;

    if (typeof projectId !== 'string') {
      return res.status(400).json({ error: 'Invalid project ID' });
    }

    const project = await getProject(projectId);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const tables = await getTables(projectId, project.database);

    return res.status(200).json(tables);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export default withAuth(handler);



