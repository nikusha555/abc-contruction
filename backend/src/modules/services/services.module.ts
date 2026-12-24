import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ServiceTranslation } from './entities/service-translation.entity';
import { Service } from './entities/service.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Service, ServiceTranslation])],
  exports: [TypeOrmModule],
})
export class ServicesModule {}
