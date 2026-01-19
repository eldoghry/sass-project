import { AbstractBaseEntity } from 'src/common/abstract/abstract-base.entity';
import { Column, Entity } from 'typeorm';

@Entity('features')
export class FeatureEntity extends AbstractBaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;
}
