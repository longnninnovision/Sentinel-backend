import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { InterceptorResponse } from 'src/shared/common/interceptors/response.interceptor';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionResponse } from 'src/shared/common/exceptions/response.exception';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const serverPort = configService.get<number>('server.port');
  if (!serverPort) {
    throw new Error('Server port is not defined in the configuration');
  }

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new InterceptorResponse());
  app.useGlobalFilters(new HttpExceptionResponse());

  await app.listen(serverPort);
  console.log(`Application is running on: http://localhost:${serverPort}`);
}
void bootstrap();
