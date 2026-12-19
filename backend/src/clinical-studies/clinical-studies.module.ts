import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ClinicalStudiesController } from './clinical-studies.controller';
import { ClinicalStudiesService } from './clinical-studies.service';

@Module({
  imports: [PrismaModule],
  controllers: [ClinicalStudiesController],
  providers: [ClinicalStudiesService],
})
export class ClinicalStudiesModule {}
