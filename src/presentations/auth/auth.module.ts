import { Module } from '@nestjs/common';
import { LoginUseCase } from 'src/applications/use-cases/auth/login.use-case';
import { AuthController } from './auth.controller';
import { ChangePasswordUseCase } from 'src/applications/use-cases/auth/change-password.use-case';

@Module({
  imports: [],
  controllers: [AuthController],
  providers: [LoginUseCase, ChangePasswordUseCase],
})
export class AuthModule {}
