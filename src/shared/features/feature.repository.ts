import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantFeatureEntity } from './entities/tenant-feature.entity';

@Injectable()
export class FeatureRepository {
  constructor(
    @InjectRepository(TenantFeatureEntity)
    private readonly tenantFeatureRepo: Repository<TenantFeatureEntity>,
  ) {}

  async findTenantFeatures(tenantId: string) {
    return this.tenantFeatureRepo.find({
      where: { tenantId },
      relations: ['feature'],
    });
  }
}
