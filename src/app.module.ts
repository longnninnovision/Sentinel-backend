import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './infrastructure/typeorm-databases/typeorm-database.module';
import { AppController } from './presentations/app/app.controller';
import { AppService } from './presentations/app/app.service';
import { AuthModule } from './presentations/auth/auth.module';
import { UserModule } from './presentations/users/user.module';
import databaseConfig from './shared/configs/database.config';
import jwtConfig from './shared/configs/jwt.config';
import serverConfig from './shared/configs/server.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
      load: [serverConfig, jwtConfig, databaseConfig],
    }),
    DatabaseModule,
    AuthModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
