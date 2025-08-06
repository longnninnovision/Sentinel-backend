import { SetMetadata } from '@nestjs/common';

export const PUBLIC_ENDPOINT_KEY = 'isPublicEndpoint';
export const Public = () => SetMetadata(PUBLIC_ENDPOINT_KEY, true);
