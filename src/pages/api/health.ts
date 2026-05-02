import type { NextApiRequest, NextApiResponse } from 'next';

/** Tiny health endpoint for uptime monitors. */
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ status: 'ok', service: 'MedCord-landing' });
}
