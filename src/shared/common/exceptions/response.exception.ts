import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

interface IValidationErrorResponse {
  statusCode: number;
  message: string[] | string;
  error: string;
}

@Catch(HttpException)
export class HttpExceptionResponse implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const errorResponse = exception.getResponse();

    if (typeof errorResponse === 'object' && errorResponse !== null) {
      const validationError = errorResponse as IValidationErrorResponse;
      response.status(status).json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        message: validationError.message,
        error: validationError.error,
      });
    } else {
      response.status(status).json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        message: errorResponse,
        error: HttpStatus.INTERNAL_SERVER_ERROR,
      });
    }
  }
}
