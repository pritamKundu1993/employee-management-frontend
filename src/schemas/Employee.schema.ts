import { z } from 'zod';

export const employeeSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Enter a valid email address'),
    position: z.string().min(2, 'Position must be at least 2 characters'),
    salary: z
        .string()
        .min(1, 'Salary is required')
        .refine((v) => !isNaN(Number(v)) && Number(v) > 0, 'Enter a valid salary'),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;
