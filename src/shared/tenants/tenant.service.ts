import { Injectable } from '@nestjs/common';
import { TenantRepository } from './tenant.repository';

@Injectable()
export class TenantService {
  constructor(private readonly tenants: TenantRepository) {}

  async create(name: string) {
    return this.tenants.createTenant(name);
  }

  async getTenant(id: number) {
    return this.tenants.findById(id);
  }
}
