import { BaseTenantEntity } from 'src/common/abstract/base-tenant.entity';
import { Entity, Column } from 'typeorm';

@Entity('users')
export class UserEntity extends BaseTenantEntity {
  @Column()
  email: string;

  @Column()
  password: string;

  @Column()
  status: string;
}
