import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { TYPEORM_CONFIG } from './common/configurations/typeorm.config';
import { TenantModule } from './shared/tenants/tenant.module';
import { UserModule } from './shared/user/user.module';
import { AuthModule } from './shared/auth/auth.module';
import { join } from 'path';
import { FeatureModule } from './shared/features/feature.module';
import { RedisModule } from './shared/Redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), 'env', `${process.env.NODE_ENV}.env`),
    }),
    TypeOrmModule.forRootAsync(TYPEORM_CONFIG),
    RedisModule,
    UserModule,
    AuthModule,
    TenantModule,
    FeatureModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
