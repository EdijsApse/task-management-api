import { z } from 'zod';

const GetIdValidators = (fieldName: string) => {
  return z.coerce
    .number({
      message: `${fieldName} must be valid numeric value!`,
    })
    .int({
      message: `${fieldName} cannot be with decimal point!`,
    })
    .positive({
      message: `${fieldName} must be positive!`,
    });
};

export const GetTaskDetailsParamSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
  }),
});

export const UpdateTaskSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
  }),
  body: z.object({
    assigned_to: GetIdValidators('Assigned To'),
    status: z.enum(['new', 'in_progress', 'completed', 'cancelled'], {
      message: 'Status should be one of the following - new, in_progress, completed, cancelled',
    }),
  }),
});

export type GetTaskDetailsInputs = z.infer<typeof GetTaskDetailsParamSchema>;
export type UpdateTaskDetailsInputs = z.infer<typeof UpdateTaskSchema>;
