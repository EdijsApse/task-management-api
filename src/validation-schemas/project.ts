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

const NameSchema = {
  name: z
    .string({ message: 'Name must be string!' })
    .min(3, 'Project name should be atleast 3 characters long!'),
};

export const CreateProjectSchema = z.object({
  body: z.object(NameSchema),
});

export const ProjectParamSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
  }),
});

export const ProjectUpdateSchema = z.object({
  params: z.object({
    id: GetIdValidators('ID'),
  }),
  body: z.object(NameSchema),
});

export const CreateProjectTaskSchema = z.object({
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

export type CreateProjectInputs = z.infer<typeof CreateProjectSchema>;
export type GetProjectInputs = z.infer<typeof ProjectParamSchema>;
export type UpdateProjectInputs = z.infer<typeof ProjectUpdateSchema>;
export type CreateProjectTaskInputs = z.infer<typeof CreateProjectTaskSchema>;
