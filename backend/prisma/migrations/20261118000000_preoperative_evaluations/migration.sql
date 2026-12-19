-- HU: Valoraciones Preoperatorias
-- Evaluaciones preoperatorias emitidas por un médico para un paciente,
-- con el detalle completo del formulario (JSONB).
-- ============================================================================
CREATE TABLE "preoperative_evaluations" (
    "id" BIGSERIAL NOT NULL,
    "patient_id" BIGINT NOT NULL,
    "doctor_id" BIGINT NOT NULL,
    "evaluation_date" DATE NOT NULL,
    "intervention" VARCHAR(300) NOT NULL,
    "content" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "preoperative_evaluations_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "preoperative_evaluations_patient_id_date_idx" ON "preoperative_evaluations"("patient_id", "evaluation_date");
CREATE INDEX "preoperative_evaluations_doctor_id_date_idx" ON "preoperative_evaluations"("doctor_id", "evaluation_date");
ALTER TABLE "preoperative_evaluations" ADD CONSTRAINT "fk_preoperative_evaluations_patient" FOREIGN KEY ("patient_id") REFERENCES "patients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "preoperative_evaluations" ADD CONSTRAINT "fk_preoperative_evaluations_doctor" FOREIGN KEY ("doctor_id") REFERENCES "doctors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
