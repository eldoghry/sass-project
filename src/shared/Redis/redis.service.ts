import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
  constructor(@Inject('REDIS_CLIENT') private readonly redisClient: Redis) {}

  async get(key: string): Promise<string | null> {
    const val = await this.redisClient.get(key);
    return val ? JSON.parse(val) : null;
  }

  async set(key: string, value: any, ttl = 300): Promise<void> {
    await this.redisClient.set(key, JSON.stringify(value), 'EX', ttl);
  }

  async del(key: string): Promise<void> {
    await this.redisClient.del(key);
  }

  async clear() {
    await this.redisClient.flushall();
  }
}
