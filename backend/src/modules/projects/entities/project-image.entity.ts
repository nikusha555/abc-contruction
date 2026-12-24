import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Project } from './project.entity';

@Entity({ name: 'project_images' })
@Index('IDX_project_images_project_sort', ['projectId', 'sortOrder'])
export class ProjectImage {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'project_id', type: 'int', unsigned: true })
  projectId!: number;

  @ManyToOne(() => Project, (project) => project.images, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'project_id', foreignKeyConstraintName: 'FK_project_images_project' })
  project!: Project;

  @Column({ name: 'image_url', type: 'varchar', length: 500 })
  imageUrl!: string;

  /** Cloudinary public ID, used to delete or transform the asset. */
  @Column({ name: 'public_id', type: 'varchar', length: 255, nullable: true })
  publicId!: string | null;

  @Column({ name: 'alt_text', type: 'varchar', length: 255, nullable: true })
  altText!: string | null;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder!: number;

  @Column({ name: 'is_cover', type: 'boolean', default: false })
  isCover!: boolean;
}
