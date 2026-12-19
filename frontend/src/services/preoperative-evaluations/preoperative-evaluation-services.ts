import { apiClient } from '../api-client';

export interface PreoperativeEvaluationPatientSummary {
  id: number;
  first_name: string;
  last_name: string;
  national_id: string;
  age: number | null;
}

export interface PreoperativeEvaluationDoctorSummary {
  id: number;
  first_name: string;
  last_name: string;
  specialty: string | null;
  license_number: string | null;
}

export interface PreoperativeEvaluation {
  id: number;
  patient_id: number;
  doctor_id: number;
  evaluation_date: string;
  intervention: string;
  content: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  patient: PreoperativeEvaluationPatientSummary;
  doctor: PreoperativeEvaluationDoctorSummary;
}

export interface CreatePreoperativeEvaluationRequest {
  patient_id: number;
  doctor_id: number;
  evaluation_date: string;
  intervention: string;
  content?: Record<string, unknown>;
}

/** POST /api/v1/preoperative-evaluations — Registrar una valoración preoperatoria. */
export async function createPreoperativeEvaluation(payload: CreatePreoperativeEvaluationRequest) {
  const response = await apiClient.post<PreoperativeEvaluation>('/api/v1/preoperative-evaluations', payload);
  return response.data;
}

/** GET /api/v1/preoperative-evaluations/patient/:patientId — Historial del paciente. */
export async function getPatientPreoperativeEvaluations(patientId: number) {
  const response = await apiClient.get<PreoperativeEvaluation[]>(
    `/api/v1/preoperative-evaluations/patient/${patientId}`,
  );
  return response.data;
}
