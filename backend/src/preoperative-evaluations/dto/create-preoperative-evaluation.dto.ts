import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsISO8601, IsString, MaxLength, Min, MinLength, IsObject } from 'class-validator';

export class CreatePreoperativeEvaluationDto {
  @ApiProperty({ description: 'Paciente.', example: 1 })
  @IsInt()
  @Min(1)
  patient_id: number;

  @ApiProperty({ description: 'Médico que emite la valoración.', example: 1 })
  @IsInt()
  @Min(1)
  doctor_id: number;

  @ApiProperty({ description: 'Fecha de la valoración (ISO).', example: '2026-11-18' })
  @IsISO8601()
  evaluation_date: string;

  @ApiProperty({ description: 'Intervención quirúrgica planificada.', example: 'Cirugía ortopédica mayor' })
  @IsString()
  @MinLength(1)
  @MaxLength(300)
  intervention: string;

  @ApiPropertyOptional({
    description: 'Detalle completo del formulario (antecedentes, hábitos, signos vitales, ECG, etc.).',
    example: { personal_history: { hta: '10 años' }, habits: { smoking: 'NIEGA' } },
  })
  @IsObject()
  content?: Record<string, unknown>;
}
