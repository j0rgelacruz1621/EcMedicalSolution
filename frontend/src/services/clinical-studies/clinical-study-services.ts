import { apiClient } from '../api-client';

export type ClinicalStudyType = 'ECHOCARDIOGRAM' | 'HOLTER' | 'ABPM';

export interface ClinicalStudy {
  id: number;
  patient_id: number;
  doctor_id: number;
  study_type: ClinicalStudyType;
  study_date: string;
  content: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  patient: { id: number; first_name: string; last_name: string };
  doctor: { id: number; first_name: string; last_name: string; specialty: string | null };
}

export interface CreateClinicalStudyRequest {
  patient_id: number;
  doctor_id: number;
  study_type: ClinicalStudyType;
  study_date: string;
  content?: Record<string, unknown>;
}

/** POST /api/v1/clinical-studies — Registrar un estudio clínico. */
export async function createClinicalStudy(payload: CreateClinicalStudyRequest) {
  const response = await apiClient.post<ClinicalStudy>('/api/v1/clinical-studies', payload);
  return response.data;
}

/** GET /api/v1/clinical-studies/patient/:patientId — Estudios del paciente. */
export async function getPatientClinicalStudies(patientId: number, studyType?: ClinicalStudyType) {
  const response = await apiClient.get<ClinicalStudy[]>(
    `/api/v1/clinical-studies/patient/${patientId}`,
    { params: studyType ? { studyType } : undefined },
  );
  return response.data;
}
