import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { LanguageCode } from '../../../common/enums/language-code.enum';
import { News } from './news.entity';

@Entity({ name: 'news_translations' })
@Index('UQ_news_translations_news_language', ['newsId', 'languageCode'], { unique: true })
export class NewsTranslation {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'news_id', type: 'int', unsigned: true })
  newsId!: number;

  @ManyToOne(() => News, (news) => news.translations, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'news_id', foreignKeyConstraintName: 'FK_news_translations_news' })
  news!: News;

  @Column({ name: 'language_code', type: 'enum', enum: LanguageCode })
  languageCode!: LanguageCode;

  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  excerpt!: string | null;

  @Column({ type: 'longtext', nullable: true })
  content!: string | null;

  @Column({ name: 'meta_title', type: 'varchar', length: 255, nullable: true })
  metaTitle!: string | null;

  @Column({ name: 'meta_description', type: 'varchar', length: 500, nullable: true })
  metaDescription!: string | null;
}
