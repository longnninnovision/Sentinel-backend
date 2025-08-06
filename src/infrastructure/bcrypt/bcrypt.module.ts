import { Global, Module } from '@nestjs/common';
import { BcryptService } from './bcrypt.service';
import { BCRYPT_SERVICE } from 'src/applications/services/bcrypt.service';

@Global()
@Module({
  providers: [
    {
      provide: BCRYPT_SERVICE,
      useClass: BcryptService,
    },
  ],
  exports: [BCRYPT_SERVICE],
})
export class BcryptModule {}
