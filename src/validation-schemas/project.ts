import { z } from 'zod';

const IdSchema = {
  id: z.coerce
    .number({
      message: 'ID must be valid numeric value!',
    })
    .int({
      message: 'ID cannot be with decimal point!',
    })
    .positive({
      message: 'ID must be positive!',
    }),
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
  params: z.object(IdSchema),
});

export const ProjectUpdateSchema = z.object({
  params: z.object(IdSchema),
  body: z.object(NameSchema),
});

export type CreateProjectInputs = z.infer<typeof CreateProjectSchema>;
export type GetProjectInputs = z.infer<typeof ProjectParamSchema>;
export type UpdateProjectInputs = z.infer<typeof ProjectUpdateSchema>;
