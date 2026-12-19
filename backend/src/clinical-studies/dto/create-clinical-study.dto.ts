import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsInt, IsISO8601, IsObject, IsString, MaxLength, Min, MinLength } from 'class-validator';

export const CLINICAL_STUDY_TYPES = ['ECHOCARDIOGRAM', 'HOLTER', 'ABPM'] as const;

export class CreateClinicalStudyDto {
  @ApiProperty({ description: 'Paciente.', example: 1 })
  @IsInt()
  @Min(1)
  patient_id: number;

  @ApiProperty({ description: 'Médico que registra el estudio.', example: 1 })
  @IsInt()
  @Min(1)
  doctor_id: number;

  @ApiProperty({ enum: CLINICAL_STUDY_TYPES, description: 'Tipo de estudio.', example: 'ECHOCARDIOGRAM' })
  @IsIn(CLINICAL_STUDY_TYPES)
  study_type: (typeof CLINICAL_STUDY_TYPES)[number];

  @ApiProperty({ description: 'Fecha del estudio (ISO).', example: '2026-11-18' })
  @IsISO8601()
  study_date: string;

  @ApiPropertyOptional({
    description: 'Detalle completo del estudio (mediciones, descripciones, conclusiones).',
    example: { FEVI: '24', conclusion: '...' },
  })
  @IsObject()
  content?: Record<string, unknown>;
}
