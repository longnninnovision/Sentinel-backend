import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import {
  ITokenPayload,
  ITokens,
  ITokenService,
} from 'src/applications/services/token.service';
import jwtConfig from 'src/shared/configs/jwt.config';

@Injectable()
export class JwtTokenService implements ITokenService {
  constructor(
    private readonly nestJwtService: NestJwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConf: ConfigType<typeof jwtConfig>,
  ) {}

  async generateTokens(payload: ITokenPayload): Promise<ITokens> {
    const { accessSecret, refreshSecret, accessExpiration, refreshExpiration } =
      this.jwtConf;

    const [accessToken, refreshToken] = await Promise.all([
      this.nestJwtService.signAsync(payload, {
        secret: accessSecret,
        expiresIn: accessExpiration,
      }),
      this.nestJwtService.signAsync(payload, {
        secret: refreshSecret,
        expiresIn: refreshExpiration,
      }),
    ]);

    return { accessToken, refreshToken };
  }

  async verifyAccessToken(token: string): Promise<ITokenPayload> {
    const payload = await this.nestJwtService.verifyAsync<ITokenPayload>(
      token,
      {
        secret: this.jwtConf.accessSecret,
      },
    );
    return payload;
  }
}
