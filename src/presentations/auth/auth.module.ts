import { Module } from '@nestjs/common';
import { JwtInfrastructureModule } from 'src/infrastructure/jwt-token/jwt-token.module';
import { LoginUseCase } from 'src/applications/use-cases/auth/login.use-case';
import { AuthController } from './auth.controller';

@Module({
  imports: [JwtInfrastructureModule],
  controllers: [AuthController],
  providers: [LoginUseCase],
})
export class AuthModule {}
