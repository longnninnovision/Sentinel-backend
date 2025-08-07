import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/applications/repositories/user.repository';
import {
  BCRYPT_SERVICE,
  IBcryptService,
} from 'src/applications/services/bcrypt.service';
import {
  ITokenService,
  TOKEN_SERVICE,
} from 'src/applications/services/token.service';
import { LoginRequestDto } from 'src/presentations/auth/dtos/login.request.dto';
import { LoginResponseDto } from 'src/presentations/auth/dtos/login.response.dto';
import { CommandBase } from 'src/shared/base/command.base';

@Injectable()
export class LoginUseCase
  implements CommandBase<LoginRequestDto, LoginResponseDto>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    @Inject(TOKEN_SERVICE) private readonly tokenService: ITokenService,
    @Inject(BCRYPT_SERVICE) private readonly bcryptService: IBcryptService,
  ) {}

  async execute(dto: LoginRequestDto) {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new BadRequestException('user_not_found');
    }

    const isPasswordValid = await this.bcryptService.compare(
      dto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new BadRequestException('invalid_password');
    }

    const { accessToken, refreshToken } =
      await this.tokenService.generateTokens({
        email: user.email,
        userId: user.id,
      });

    return {
      accessToken,
      refreshToken,
    };
  }
}
