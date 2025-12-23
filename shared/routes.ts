import { z } from 'zod';

export const api = {
  // We can add REST endpoints for historical data if needed later
  sessions: {
    list: {
      method: 'GET' as const,
      path: '/api/sessions',
      responses: {
        200: z.array(z.object({
          id: z.number(),
          username: z.string(),
          userId: z.string(),
          connectedAt: z.string().nullable(),
          disconnectedAt: z.string().nullable()
        }))
      }
    }
  }
};
