import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { FeatureEntity } from './entities/feature.entity';
import { TenantFeatureEntity } from './entities/tenant-feature.entity';
import { FeatureGuard } from './feature.guard';
import { FeatureRepository } from './feature.repository';
import { FeatureService } from './feature.service';

@Module({
  imports: [TypeOrmModule.forFeature([FeatureEntity, TenantFeatureEntity])],
  providers: [FeatureService, FeatureRepository, FeatureGuard],
  exports: [FeatureService, FeatureGuard],
})
export class FeatureModule {}
