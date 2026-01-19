import { Injectable } from '@nestjs/common';
import { FeatureRepository } from './feature.repository';
import { RedisService } from '../Redis/redis.service';

@Injectable()
export class FeatureService {
  constructor(
    private readonly repo: FeatureRepository,
    private readonly redis: RedisService,
  ) {}

  private cacheKey(tenantId: number) {
    return `tenant:${tenantId}:features`;
  }

  async isEnabled(tenantId: number, code: string): Promise<boolean> {
    const key = this.cacheKey(tenantId);

    const cached = await this.redis?.get(key);

    console.log(cached);

    if (cached) {
      return cached[code] === true;
    }

    const rows = await this.repo.findTenantFeatures(tenantId);

    const map = {};
    for (const row of rows) {
      map[row.feature.code] = row.isEnabled;
    }

    await this.redis?.set(key, map, 600);

    return map[code] === true;
  }

  async invalidateCache(tenantId: number) {
    await this.redis?.del(this.cacheKey(tenantId));
  }
}
