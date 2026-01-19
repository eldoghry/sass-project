import { Repository } from 'typeorm';
import { TenantEntity } from './tenant.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TenantRepository {
  constructor(
    @InjectRepository(TenantEntity)
    private readonly repo: Repository<TenantEntity>,
  ) {}

  createTenant(name: string) {
    const tenant = this.repo.create({ name });
    return this.repo.save(tenant);
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }
}
