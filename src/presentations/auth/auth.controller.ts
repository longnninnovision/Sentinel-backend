import { Body, Controller, Post } from '@nestjs/common';
import { LoginUseCase } from 'src/applications/use-cases/auth/login.use-case';
import { LoginRequestDto } from 'src/presentations/auth/dtos/login.request.dto';
import { ChangePasswordRequestDto } from './dtos/change-password.request.dto';
import { ChangePasswordUseCase } from 'src/applications/use-cases/auth/change-password.use-case';
import { Public } from 'src/shared/common/decorators/public.decorator';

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
  changePassword(@Body() changePasswordDto: ChangePasswordRequestDto) {
    return this.changePasswordUseCase.execute(changePasswordDto);
  }
}
