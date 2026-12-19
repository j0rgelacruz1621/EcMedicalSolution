import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { SupabaseModule } from './supabase/supabase.module';
import { UsersModule } from './users/users.module';
import { DoctorsModule } from './doctors/doctors.module';
import { PrismaModule } from './prisma/prisma.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { MedicalCentersModule } from './medical-centers/medical-centers.module';
import { TasksModule } from './tasks/tasks.module';
import { ReportsModule } from './reports/reports.module';
import { PatientsModule } from './patients/patients.module';
import { RecipesModule } from './recipes/recipes.module';
import { MedicalReportsModule } from './medical-reports/medical-reports.module';
import { LaboratoryModule } from './laboratory/laboratory.module';
import { PreoperativeEvaluationsModule } from './preoperative-evaluations/preoperative-evaluations.module';
import { ClinicalStudiesModule } from './clinical-studies/clinical-studies.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env'],
    }),
    SupabaseModule,
    PrismaModule,
    AuthModule,
    UsersModule,
    DoctorsModule,
    AppointmentsModule,
    MedicalCentersModule,
    TasksModule,
    ReportsModule,
    PatientsModule,
    RecipesModule,
    MedicalReportsModule,
    LaboratoryModule,
    PreoperativeEvaluationsModule,
    ClinicalStudiesModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
