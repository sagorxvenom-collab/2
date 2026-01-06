import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from './jwt';
import type { JWTPayload } from './jwt';

export interface AuthenticatedRequest extends NextApiRequest {
  user?: JWTPayload;
}

export function withAuth(
  handler: (req: AuthenticatedRequest, res: NextApiResponse) => Promise<void>
) {
  return async (req: AuthenticatedRequest, res: NextApiResponse) => {
    try {
      const token = req.cookies.token || req.headers.authorization?.replace('Bearer ', '');

      if (!token) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const payload = verifyToken(token);

      if (!payload) {
        return res.status(401).json({ error: 'Invalid token' });
      }

      req.user = payload;
      return handler(req, res);
    } catch (error) {
      return res.status(500).json({ error: 'Authentication failed' });
    }
  };
}



