import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .nonempty('Please enter your email')
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'please enter valid email'),
  password: z.string().nonempty('Please enter your password'),
});
export type loginFormType = z.infer<typeof loginSchema>;
