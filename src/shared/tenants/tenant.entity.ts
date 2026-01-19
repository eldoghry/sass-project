import { AbstractBaseEntity } from 'src/common/abstract/abstract-base.entity';
import { Entity, Column } from 'typeorm';

@Entity('tenants')
export class TenantEntity extends AbstractBaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ default: 'ACTIVE' })
  status: string;
}
