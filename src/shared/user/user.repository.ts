import { Injectable } from '@nestjs/common';
import { UserEntity } from './entities/user.entity';
import { DataSource } from 'typeorm';
import { BaseTenantRepository } from 'src/common/abstract/base-tenant.repository';

@Injectable()
export class UserRepository extends BaseTenantRepository<UserEntity> {
  constructor(dataSource: DataSource) {
    super(UserEntity, dataSource);
  }

  async findByEmail(
    tenantId: string,
    email: string,
  ): Promise<UserEntity | null> {
    return this.repository.findOne({
      where: {
        tenantId,
        email,
      },
    });
  }
}
