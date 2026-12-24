import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { ProjectImage } from './project-image.entity';
import { ProjectTranslation } from './project-translation.entity';

@Entity({ name: 'projects' })
@Index('UQ_projects_slug', ['slug'], { unique: true })
@Index('IDX_projects_published_sort', ['isPublished', 'sortOrder'])
@Index('IDX_projects_category', ['category'])
export class Project {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ type: 'varchar', length: 200 })
  slug!: string;

  @Column({ type: 'varchar', length: 100 })
  category!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  location!: string | null;

  /** Returned by TypeORM as an ISO date string (YYYY-MM-DD). */
  @Column({ name: 'completion_date', type: 'date', nullable: true })
  completionDate!: string | null;

  @Column({ name: 'is_featured', type: 'boolean', default: false })
  isFeatured!: boolean;

  @Column({ name: 'is_published', type: 'boolean', default: false })
  isPublished!: boolean;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @OneToMany(() => ProjectTranslation, (translation) => translation.project)
  translations!: ProjectTranslation[];

  @OneToMany(() => ProjectImage, (image) => image.project)
  images!: ProjectImage[];
}
