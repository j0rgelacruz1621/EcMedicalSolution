import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/dto/error-response.dto';
import { CreateClinicalStudyDto } from './dto/create-clinical-study.dto';
import { ClinicalStudiesService } from './clinical-studies.service';

@ApiTags('clinical-studies')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({ type: ErrorResponseDto, description: 'Token ausente, inválido o expirado.' })
@Controller('api/v1/clinical-studies')
export class ClinicalStudiesController {
  constructor(private readonly service: ClinicalStudiesService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Registrar un estudio clínico (ecocardiograma, holter, MAPA).' })
  @ApiCreatedResponse({ description: 'Estudio creado.' })
  @ApiNotFoundResponse({ type: ErrorResponseDto, description: 'Paciente o médico no encontrado.' })
  create(@Body() payload: CreateClinicalStudyDto) {
    return this.service.create(payload);
  }

  @Get('patient/:patientId')
  @ApiOperation({ summary: 'Estudios clínicos de un paciente, opcionalmente filtrados por tipo.' })
  @ApiQuery({ name: 'studyType', required: false, enum: ['ECHOCARDIOGRAM', 'HOLTER', 'ABPM'] })
  @ApiOkResponse({ description: 'Lista de estudios, del más reciente al más antiguo.' })
  @ApiNotFoundResponse({ type: ErrorResponseDto, description: 'Paciente no encontrado.' })
  listByPatient(
    @Param('patientId', ParseIntPipe) patientId: number,
    @Query('studyType') studyType?: string,
  ) {
    return this.service.listByPatient(patientId, studyType);
  }
}
