import { z } from 'zod';

export const indexSchemaField = z.int().positive();

export const workoutSchema = z.object({
  description: z.string(),
});
export type WorkoutSchema = z.output<typeof workoutSchema>;

export const resultSchema = z.object({
  description: z.string(),
});
export type ResultSchema = z.output<typeof resultSchema>;
