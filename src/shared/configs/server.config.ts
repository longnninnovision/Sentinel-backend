import { registerAs } from '@nestjs/config';

export interface ServerConfig {
  port: number;
}

export default registerAs<ServerConfig>('server', () => ({
  port: parseInt(process.env.SERVER_PORT ?? '3000', 10),
}));
