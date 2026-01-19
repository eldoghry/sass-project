// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class RedisService {
//   constructor(@Inject('REDIS') private client: Redis) {}

//   async get(key: string) {
//     const val = await this.client.get(key);
//     return val ? JSON.parse(val) : null;
//   }

//   async set(key: string, value: any, ttl = 300) {
//     await this.client.set(key, JSON.stringify(value), 'EX', ttl);
//   }

//   async del(key: string) {
//     await this.client.del(key);
//   }
// }
