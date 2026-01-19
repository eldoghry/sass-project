import { RedisService } from './shared/Redis/redis.service';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { JwtAuthGuard } from './shared/auth/jwt-auth.guard';
import { Feature } from './shared/features/feature.decorator';
import { FeatureGuard } from './shared/features/feature.guard';

@UseGuards(JwtAuthGuard)
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly redis: RedisService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @UseGuards(FeatureGuard)
  @Feature('ocr')
  @Get('ocr')
  ocr(): string {
    return 'You can use ocr feature';
  }

  @UseGuards(FeatureGuard)
  @Feature('invoice')
  @Get('invoice')
  invoice(): string {
    return 'you can use invoice feature';
  }

  @Get('cache/clear')
  async clearCache() {
    await this.redis.clear();
    return 'OK';
  }
}
