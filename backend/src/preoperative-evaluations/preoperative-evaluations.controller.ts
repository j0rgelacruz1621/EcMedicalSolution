import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/dto/error-response.dto';
import { CreatePreoperativeEvaluationDto } from './dto/create-preoperative-evaluation.dto';
import { PreoperativeEvaluationsService } from './preoperative-evaluations.service';

@ApiTags('preoperative-evaluations')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({ type: ErrorResponseDto, description: 'Token ausente, inválido o expirado.' })
@Controller('api/v1/preoperative-evaluations')
export class PreoperativeEvaluationsController {
  constructor(private readonly service: PreoperativeEvaluationsService) { }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Registrar una valoración preoperatoria.' })
  @ApiCreatedResponse({ description: 'Valoración creada.' })
  @ApiNotFoundResponse({ type: ErrorResponseDto, description: 'Paciente o médico no encontrado.' })
  create(@Body() payload: CreatePreoperativeEvaluationDto) {
    return this.service.create(payload);
  }

  @Get('patient/:patientId')
  @ApiOperation({ summary: 'Historial de valoraciones preoperatorias de un paciente.' })
  @ApiOkResponse({ description: 'Lista de valoraciones, de la más reciente a la más antigua.' })
  @ApiNotFoundResponse({ type: ErrorResponseDto, description: 'Paciente no encontrado.' })
  listByPatient(@Param('patientId', ParseIntPipe) patientId: number) {
    return this.service.listByPatient(patientId);
  }
}
