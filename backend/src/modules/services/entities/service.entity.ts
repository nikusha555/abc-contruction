import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { ServiceTranslation } from './service-translation.entity';

@Entity({ name: 'services' })
@Index('UQ_services_slug', ['slug'], { unique: true })
@Index('IDX_services_active_sort', ['isActive', 'sortOrder'])
export class Service {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ type: 'varchar', length: 200 })
  slug!: string;

  /** Icon identifier (e.g. a Lucide icon name). */
  @Column({ type: 'varchar', length: 100, nullable: true })
  icon!: string | null;

  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  imageUrl!: string | null;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder!: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @OneToMany(() => ServiceTranslation, (translation) => translation.service)
  translations!: ServiceTranslation[];
}
