import { Request, Response, NextFunction } from 'express';
import { ZodType } from 'zod';

export const validate = (validationSchema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = validationSchema.safeParse({
      body: req.body,
      params: req.params,
    });

    if (!result.success) {
      return res.status(400).json({
        message: 'Invalid inputs provided!',
        errors: result.error.issues.map((issue) => ({
          field: issue.path[issue.path.length - 1],
          message: issue.message,
        })),
      });
    }

    res.locals.validated = result.data;

    next();
  };
};
