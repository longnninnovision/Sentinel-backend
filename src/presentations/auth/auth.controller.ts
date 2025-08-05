import { Body, Controller, Post } from '@nestjs/common';
import { LoginUseCase } from 'src/applications/use-cases/auth/login.use-case';
import { LoginRequestDto } from 'src/presentations/auth/dtos/login.request.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  @Post('login')
  login(@Body() loginDto: LoginRequestDto) {
    return this.loginUseCase.execute(loginDto);
  }
}
