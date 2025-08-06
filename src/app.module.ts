import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './presentations/app/app.controller';
import { AppService } from './presentations/app/app.service';
import { AuthModule } from './presentations/auth/auth.module';
import { UserModule } from './presentations/users/user.module';
import databaseConfig from './shared/configs/database.config';
import jwtConfig from './shared/configs/jwt.config';
import serverConfig from './shared/configs/server.config';
import { JwtInfrastructureModule } from './infrastructure/jwt-token/jwt-token.module';
import { BcryptModule } from './infrastructure/bcrypt/bcrypt.module';
import { DatabaseModule } from './infrastructure/typeorm-databases/typeorm-database.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './shared/common/guards/auth.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
      load: [serverConfig, jwtConfig, databaseConfig],
    }),
    JwtInfrastructureModule,
    BcryptModule,
    DatabaseModule,
    AuthModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    AppService,
  ],
})
export class AppModule {}
