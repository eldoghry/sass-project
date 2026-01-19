import { Repository, FindOptionsWhere, DataSource, DeepPartial } from 'typeorm';
import { BaseTenantEntity } from './base-tenant.entity';

export abstract class BaseTenantRepository<T extends BaseTenantEntity> {
  protected repository: Repository<T>;

  constructor(entity: new () => T, dataSource: DataSource) {
    this.repository = dataSource.getRepository(entity);
  }

  // 🔐 tenant enforced
  async findOneById(id: string, tenantId: string): Promise<T | null> {
    return this.repository.findOne({
      where: { id, tenantId } as FindOptionsWhere<T>,
    });
  }

  async findAll(tenantId: string): Promise<T[]> {
    return this.repository.find({
      where: { tenantId } as FindOptionsWhere<T>,
    });
  }

  async createOne(tenantId: string, data: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create({
      ...data,
      tenantId,
    });

    return this.repository.save(entity);
  }

  async updateById(id: string, tenantId: string, data: DeepPartial<T>) {
    return this.repository.update(
      { id, tenantId } as FindOptionsWhere<T>,
      data as any,
    );
  }

  async deleteById(id: string, tenantId: string) {
    return this.repository.delete({
      id,
      tenantId,
    } as FindOptionsWhere<T>);
  }
}
