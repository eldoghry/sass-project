import { Repository, FindOptionsWhere, DataSource, DeepPartial } from 'typeorm';
import { AbstractBaseEntity } from './abstract-base.entity';

export abstract class AbstractBaseRepository<T extends AbstractBaseEntity> {
  protected repository: Repository<T>;

  constructor(entity: new () => T, dataSource: DataSource) {
    this.repository = dataSource.getRepository(entity);
  }

  async findOneById(id: string): Promise<T | null> {
    return this.repository.findOne({
      where: { id } as FindOptionsWhere<T>,
    });
  }

  async findAll(id: string): Promise<T[]> {
    return this.repository.find({
      where: { id } as FindOptionsWhere<T>,
    });
  }

  async createOne(data: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create({
      ...data,
    });

    return this.repository.save(entity);
  }

  async updateById(id: string, data: DeepPartial<T>) {
    return this.repository.update({ id } as FindOptionsWhere<T>, data as any);
  }

  async deleteById(id: string) {
    return this.repository.delete({
      id,
    } as FindOptionsWhere<T>);
  }
}
