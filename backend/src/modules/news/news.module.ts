import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { NewsTranslation } from './entities/news-translation.entity';
import { News } from './entities/news.entity';

@Module({
  imports: [TypeOrmModule.forFeature([News, NewsTranslation])],
  exports: [TypeOrmModule],
})
export class NewsModule {}
