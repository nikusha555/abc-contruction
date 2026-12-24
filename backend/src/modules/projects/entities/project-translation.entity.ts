import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { LanguageCode } from '../../../common/enums/language-code.enum';
import { Project } from './project.entity';

@Entity({ name: 'project_translations' })
@Index('UQ_project_translations_project_language', ['projectId', 'languageCode'], {
  unique: true,
})
export class ProjectTranslation {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'project_id', type: 'int', unsigned: true })
  projectId!: number;

  @ManyToOne(() => Project, (project) => project.translations, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'project_id', foreignKeyConstraintName: 'FK_project_translations_project' })
  project!: Project;

  @Column({ name: 'language_code', type: 'enum', enum: LanguageCode })
  languageCode!: LanguageCode;

  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @Column({ name: 'short_description', type: 'varchar', length: 500, nullable: true })
  shortDescription!: string | null;

  @Column({ type: 'mediumtext', nullable: true })
  description!: string | null;

  @Column({ name: 'meta_title', type: 'varchar', length: 255, nullable: true })
  metaTitle!: string | null;

  @Column({ name: 'meta_description', type: 'varchar', length: 500, nullable: true })
  metaDescription!: string | null;
}
