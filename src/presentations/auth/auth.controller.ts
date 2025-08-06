import { Body, Controller, Post } from '@nestjs/common';
import { LoginUseCase } from 'src/applications/use-cases/auth/login.use-case';
import { LoginRequestDto } from 'src/presentations/auth/dtos/login.request.dto';
import { ChangePasswordRequestDto } from './dtos/change-password.request.dto';
import { ChangePasswordUseCase } from 'src/applications/use-cases/auth/change-password.use-case';
import { Public } from 'src/shared/common/decorators/public.decorator';
import { UserRequest } from 'src/shared/common/decorators/user-request.decorator';
import { UserInRequest } from 'src/shared/base/user-in-request.base';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly changePasswordUseCase: ChangePasswordUseCase,
  ) {}

  @Public()
  @Post('login')
  login(@Body() loginDto: LoginRequestDto) {
    return this.loginUseCase.execute(loginDto);
  }

  @Post('change-password')
  changePassword(
    @Body() changePasswordDto: ChangePasswordRequestDto,
    @UserRequest() userRequest: UserInRequest,
  ) {
    return this.changePasswordUseCase.execute({
      userRequest,
      dto: changePasswordDto,
    });
  }
}
