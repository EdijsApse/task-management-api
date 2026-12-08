import { Response } from 'express';

export type ResponseWithValidatedFields<T> = Response<
  {},
  {
    validated: T;
  }
>;
