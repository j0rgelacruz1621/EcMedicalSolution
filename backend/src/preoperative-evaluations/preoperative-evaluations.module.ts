import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PreoperativeEvaluationsController } from './preoperative-evaluations.controller';
import { PreoperativeEvaluationsService } from './preoperative-evaluations.service';

@Module({
  imports: [PrismaModule],
  controllers: [PreoperativeEvaluationsController],
  providers: [PreoperativeEvaluationsService],
})
export class PreoperativeEvaluationsModule {}
