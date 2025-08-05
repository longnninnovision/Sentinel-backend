import { Inject, Injectable } from '@nestjs/common';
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
    @Inject(TOKEN_SERVICE) private readonly tokenService: ITokenService,
  ) {}

  async execute(dto: LoginRequestDto) {
    console.log('Executing CreateUserUseCase with DTO:', dto);

    const { accessToken, refreshToken } =
      await this.tokenService.generateTokens({
        email: 'mail@example.com',
        sub: 'user_id_example',
      });

    return {
      accessToken,
      refreshToken,
    };
  }
}
