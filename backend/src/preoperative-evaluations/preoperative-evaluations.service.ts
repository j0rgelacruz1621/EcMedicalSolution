import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePreoperativeEvaluationDto } from './dto/create-preoperative-evaluation.dto';

const includeRelations = {
  patient: {
    select: { id: true, firstName: true, lastName: true, nationalId: true, age: true },
  },
  doctor: {
    select: { id: true, firstName: true, lastName: true, specialty: true, licenseNumber: true },
  },
} satisfies Prisma.PreoperativeEvaluationInclude;

function toResponse(evaluation: Prisma.PreoperativeEvaluationGetPayload<{ include: typeof includeRelations }>) {
  return {
    id: Number(evaluation.id),
    patient_id: Number(evaluation.patientId),
    doctor_id: Number(evaluation.doctorId),
    evaluation_date: evaluation.evaluationDate.toISOString().slice(0, 10),
    intervention: evaluation.intervention,
    content: evaluation.content,
    created_at: evaluation.createdAt.toISOString(),
    updated_at: evaluation.updatedAt.toISOString(),
    patient: {
      id: Number(evaluation.patient.id),
      first_name: evaluation.patient.firstName,
      last_name: evaluation.patient.lastName,
      national_id: evaluation.patient.nationalId,
      age: evaluation.patient.age,
    },
    doctor: {
      id: Number(evaluation.doctor.id),
      first_name: evaluation.doctor.firstName,
      last_name: evaluation.doctor.lastName,
      specialty: evaluation.doctor.specialty,
      license_number: evaluation.doctor.licenseNumber,
    },
  };
}

@Injectable()
export class PreoperativeEvaluationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(payload: CreatePreoperativeEvaluationDto) {
    const patient = await this.prisma.patient.findUnique({ where: { id: payload.patient_id } });
    if (!patient) throw new NotFoundException('Paciente no encontrado.');
    const doctor = await this.prisma.doctor.findUnique({ where: { id: payload.doctor_id } });
    if (!doctor) throw new NotFoundException('Médico no encontrado.');

    const created = await this.prisma.preoperativeEvaluation.create({
      data: {
        patientId: payload.patient_id,
        doctorId: payload.doctor_id,
        evaluationDate: new Date(payload.evaluation_date),
        intervention: payload.intervention,
        content: (payload.content ?? {}) as Prisma.InputJsonValue,
      },
      include: includeRelations,
    });
    return toResponse(created);
  }

  async listByPatient(patientId: number) {
    const patient = await this.prisma.patient.findUnique({ where: { id: patientId } });
    if (!patient) throw new NotFoundException('Paciente no encontrado.');
    const evaluations = await this.prisma.preoperativeEvaluation.findMany({
      where: { patientId },
      orderBy: { evaluationDate: 'desc' },
      include: includeRelations,
    });
    return evaluations.map(toResponse);
  }
}
