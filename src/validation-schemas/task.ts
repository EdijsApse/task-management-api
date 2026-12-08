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

export const GetTasksParamSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
  }),
});

export const CreateTaskSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
  }),
  body: z.object({
    assigned_to: GetIdValidators('Assigned To'),
    title: z
      .string({
        message: 'Title is required and must be string!',
      })
      .min(3, {
        message: 'Title should be atleast 3 characters long!',
      }),
    description: z.string().optional(),
  }),
});

export const GetTaskDetailsParamSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
    taskId: GetIdValidators('Task ID'),
  }),
});

export const UpdateTaskSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
    taskId: GetIdValidators('Task ID'),
  }),
  body: z.object({
    assigned_to: GetIdValidators('Assigned To'),
    status: z
      .number({
        message: 'Status must be number!',
      })
      .int({
        message: 'Status cannot be with decimal point!',
      })
      .positive({
        message: 'Status must be positive!',
      }),
  }),
});

export type GetTasksInputs = z.infer<typeof GetTasksParamSchema>;
export type CreateTaskInputs = z.infer<typeof CreateTaskSchema>;
export type GetTaskDetailsInputs = z.infer<typeof GetTaskDetailsParamSchema>;
export type UpdateTaskDetailsInputs = z.infer<typeof UpdateTaskSchema>;
