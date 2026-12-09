import AppError from './AppError';

class ResourceNotFound extends AppError {
  constructor(message: string = 'Resource not found!') {
    super(message, 404);
  }
}

export default ResourceNotFound;
