import { Column } from 'typeorm';
import { AbstractBaseEntity } from './abstract-base.entity';

export abstract class BaseTenantEntity extends AbstractBaseEntity {
  @Column({ type: 'uuid' })
  tenantId: string;
}
