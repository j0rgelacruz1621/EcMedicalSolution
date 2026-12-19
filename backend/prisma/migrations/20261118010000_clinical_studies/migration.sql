-- HU: Estudios Clínicos (ecocardiograma, holter, MAPA)
-- Estudios clínicos registrados por el médico con el detalle del formulario (JSONB).
-- ============================================================================
CREATE TABLE "clinical_studies" (
    "id" BIGSERIAL NOT NULL,
    "patient_id" BIGINT NOT NULL,
    "doctor_id" BIGINT NOT NULL,
    "study_type" VARCHAR(50) NOT NULL,
    "study_date" DATE NOT NULL,
    "content" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "clinical_studies_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "clinical_studies_patient_type_date_idx" ON "clinical_studies"("patient_id", "study_type", "study_date");
ALTER TABLE "clinical_studies" ADD CONSTRAINT "fk_clinical_studies_patient" FOREIGN KEY ("patient_id") REFERENCES "patients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "clinical_studies" ADD CONSTRAINT "fk_clinical_studies_doctor" FOREIGN KEY ("doctor_id") REFERENCES "doctors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
