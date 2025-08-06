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
import { CommandBase } from 'src/shared/base/command.base';
import { UserInRequest } from 'src/shared/base/user-in-request.base';

export interface ChangePasswordCommand {
  userRequest: UserInRequest;
  dto: ChangePasswordRequestDto;
}

@Injectable()
export class ChangePasswordUseCase
  implements CommandBase<ChangePasswordCommand, string>
{
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(BCRYPT_SERVICE)
    private readonly bcryptService: IBcryptService,
  ) {}

  async execute({ userRequest, dto }: ChangePasswordCommand): Promise<string> {
    const user = await this.userRepository.findById(userRequest.userId);
    if (!user) {
      throw new NotFoundException('user_not_found');
    }

    const isCurrentPasswordValid = await this.bcryptService.compare(
      dto.oldPassword,
      user.password,
    );
    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('invalid_password');
    }

    const newPasswordHash = await this.bcryptService.hash(dto.newPassword);
    user.password = newPasswordHash;
    await this.userRepository.save(user);

    return 'password_changed_successfully';
  }
}
