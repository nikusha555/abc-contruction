import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProjectImage } from './entities/project-image.entity';
import { ProjectTranslation } from './entities/project-translation.entity';
import { Project } from './entities/project.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Project, ProjectTranslation, ProjectImage])],
  exports: [TypeOrmModule],
})
export class ProjectsModule {}
