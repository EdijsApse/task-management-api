import { NextFunction, Request, Response } from 'express';
import AppError from '../errors/AppError';

const ErrorHandler = (error: Error, _: Request, response: Response, next: NextFunction) => {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      message: error.message,
    });
  }

  return response.status(500).json({
    message: 'Internal server error',
  });
};

export default ErrorHandler;
