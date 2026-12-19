import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClinicalStudyDto } from './dto/create-clinical-study.dto';

const includeRelations = {
  patient: { select: { id: true, firstName: true, lastName: true } },
  doctor: { select: { id: true, firstName: true, lastName: true, specialty: true } },
} satisfies Prisma.ClinicalStudyInclude;

function toResponse(study: Prisma.ClinicalStudyGetPayload<{ include: typeof includeRelations }>) {
  return {
    id: Number(study.id),
    patient_id: Number(study.patientId),
    doctor_id: Number(study.doctorId),
    study_type: study.studyType,
    study_date: study.studyDate.toISOString().slice(0, 10),
    content: study.content,
    created_at: study.createdAt.toISOString(),
    updated_at: study.updatedAt.toISOString(),
    patient: {
      id: Number(study.patient.id),
      first_name: study.patient.firstName,
      last_name: study.patient.lastName,
    },
    doctor: {
      id: Number(study.doctor.id),
      first_name: study.doctor.firstName,
      last_name: study.doctor.lastName,
      specialty: study.doctor.specialty,
    },
  };
}

@Injectable()
export class ClinicalStudiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(payload: CreateClinicalStudyDto) {
    const patient = await this.prisma.patient.findUnique({ where: { id: payload.patient_id } });
    if (!patient) throw new NotFoundException('Paciente no encontrado.');
    const doctor = await this.prisma.doctor.findUnique({ where: { id: payload.doctor_id } });
    if (!doctor) throw new NotFoundException('Médico no encontrado.');

    const created = await this.prisma.clinicalStudy.create({
      data: {
        patientId: payload.patient_id,
        doctorId: payload.doctor_id,
        studyType: payload.study_type,
        studyDate: new Date(payload.study_date),
        content: (payload.content ?? {}) as Prisma.InputJsonValue,
      },
      include: includeRelations,
    });
    return toResponse(created);
  }

  async listByPatient(patientId: number, studyType?: string) {
    const patient = await this.prisma.patient.findUnique({ where: { id: patientId } });
    if (!patient) throw new NotFoundException('Paciente no encontrado.');
    const studies = await this.prisma.clinicalStudy.findMany({
      where: { patientId, ...(studyType ? { studyType } : {}) },
      orderBy: { studyDate: 'desc' },
      include: includeRelations,
    });
    return studies.map(toResponse);
  }
}
