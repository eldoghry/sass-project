import { BaseTenantEntity } from 'src/common/abstract/base-tenant.entity';
import { Entity, ManyToOne, JoinColumn, Column } from 'typeorm';
import { FeatureEntity } from './feature.entity';

@Entity('tenant_features')
export class TenantFeatureEntity extends BaseTenantEntity {
  @ManyToOne(() => FeatureEntity)
  @JoinColumn({ name: 'feature_id' })
  feature: FeatureEntity;

  @Column({ default: true })
  isEnabled: boolean;
}
