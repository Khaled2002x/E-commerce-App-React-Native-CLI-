import { z } from 'zod';

export const signUpSchema = z
  .object({
    name: z
      .string()
      .nonempty('Please enter Your name')
      .trim()
      .min(3, 'please enter valid Name')
      .max(10, 'max character is 10 char'),
    email: z
      .string()
      .nonempty('Please enter your email')
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'please enter valid email'),
    password: z
      .string()
      .nonempty('Please enter your password')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
        'Password must be at least 8 characters and include at least one uppercase letter, one lowercase letter, one number, and one special character.',
      ),
    rePassword: z.string().nonempty('Please enter your password'),
    phone: z
      .string()
      .nonempty('please enter your phone')
      .regex(
        /^01[0125][0-9]{8}$/,
        'Mobile number must be a valid Egyptian number starting with 010, 011, 012, or 015',
      ),
  })
  .refine(data => data.password === data.rePassword, {
    path: ['rePassword'],
    message: "Password don't match with rePassword",
  });
export type signUpFormType = z.infer<typeof signUpSchema>;
