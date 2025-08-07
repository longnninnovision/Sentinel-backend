import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { UserInRequest } from 'src/shared/base/user-in-request.base';

export const UserRequest = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): UserInRequest => {
    const request = ctx
      .switchToHttp()
      .getRequest<Request & { user?: UserInRequest }>();
    return request.user as UserInRequest;
  },
);
