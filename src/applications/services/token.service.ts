export const TOKEN_SERVICE = Symbol('TOKEN_SERVICE');

export interface ITokenPayload {
  sub: string;
  email: string;
}

export interface ITokens {
  accessToken: string;
  refreshToken: string;
}

export interface ITokenService {
  generateTokens(payload: ITokenPayload): Promise<ITokens>;
  verifyAccessToken(token: string): Promise<ITokenPayload>;
}
