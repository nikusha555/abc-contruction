import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { LanguageCode } from '../../../common/enums/language-code.enum';
import { Service } from './service.entity';

@Entity({ name: 'service_translations' })
@Index('UQ_service_translations_service_language', ['serviceId', 'languageCode'], {
  unique: true,
})
export class ServiceTranslation {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'service_id', type: 'int', unsigned: true })
  serviceId!: number;

  @ManyToOne(() => Service, (service) => service.translations, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'service_id', foreignKeyConstraintName: 'FK_service_translations_service' })
  service!: Service;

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
