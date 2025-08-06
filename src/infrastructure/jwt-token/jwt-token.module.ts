import { Global, Module } from '@nestjs/common';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { TOKEN_SERVICE } from 'src/applications/services/token.service';
import { JwtTokenService } from './jwt-token.service';
import jwtConfig from 'src/shared/configs/jwt.config';

@Global()
@Module({
  imports: [ConfigModule.forFeature(jwtConfig), NestJwtModule.register({})],
  providers: [
    {
      provide: TOKEN_SERVICE,
      useClass: JwtTokenService,
    },
  ],
  exports: [TOKEN_SERVICE],
})
export class JwtInfrastructureModule {}
