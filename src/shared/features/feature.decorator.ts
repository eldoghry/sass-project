import { SetMetadata } from '@nestjs/common';

export const Feature = (code: string) => SetMetadata('feature', code);
