import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { FeatureService } from './feature.service';

@Injectable()
export class FeatureGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly featureService: FeatureService,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const featureCode = this.reflector.get<string>('feature', ctx.getHandler());

    if (!featureCode) return true;

    const { tenantId } = ctx.switchToHttp().getRequest().user;

    const isEnabled = await this.featureService.isEnabled(
      tenantId,
      featureCode,
    );

    if (!isEnabled) throw new ForbiddenException('Feature disabled');

    return true;
  }
}
