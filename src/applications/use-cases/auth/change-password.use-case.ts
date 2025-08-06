import {
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/applications/repositories/user.repository';
import {
  BCRYPT_SERVICE,
  IBcryptService,
} from 'src/applications/services/bcrypt.service';
import { ChangePasswordRequestDto } from 'src/presentations/auth/dtos/change-password.request.dto';
import { ChangePasswordResponseDto } from 'src/presentations/auth/dtos/change-password.response.dto';
import { CommandBase } from 'src/shared/base/command.base';

export interface ChangePasswordCommand {
  userId: string;
  dto: ChangePasswordRequestDto;
}

@Injectable()
export class ChangePasswordUseCase implements CommandBase<any, any> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(BCRYPT_SERVICE)
    private readonly bcryptService: IBcryptService,
  ) {}

  async execute(command: any): Promise<any> {}
}
