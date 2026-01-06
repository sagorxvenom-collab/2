import type { NextApiRequest, NextApiResponse } from 'next';
import { withAuth } from '@/lib/auth/middleware';
import { getProject } from '@/lib/storage/projects';
import { executeSQL } from '@/lib/db/query';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { projectId, sql } = req.body;

    if (!projectId || !sql) {
      return res.status(400).json({ error: 'Project ID and SQL query are required' });
    }

    const project = await getProject(projectId);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const result = await executeSQL(projectId, project.database, sql);

    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
}

export default withAuth(handler);



