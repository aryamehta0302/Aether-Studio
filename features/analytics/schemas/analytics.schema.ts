import { z } from 'zod';

export const CreateDashboardSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  description: z.string().optional()
});

export type CreateDashboardData = z.infer<typeof CreateDashboardSchema>;
