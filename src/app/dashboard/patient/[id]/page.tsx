import { notFound } from 'next/navigation';
import { patients } from '@/lib/data';
import { PatientOverview } from '@/components/patient-overview';
import { VitalsChart } from '@/components/vitals-chart';
import { DiagnosisAssistant } from '@/components/diagnosis-assistant';
import { HistorySummary } from '@/components/history-summary';
import { RecommendedSteps } from '@/components/recommended-steps';

export default function PatientDetailPage({ params }: { params: { id: string } }) {
  const patient = patients.find((p) => p.id === params.id);

  if (!patient) {
    notFound();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1 flex flex-col gap-8">
        <PatientOverview patient={patient} />
        <VitalsChart vitals={patient.vitals} />
      </div>
      <div className="lg:col-span-2 flex flex-col gap-8">
        <DiagnosisAssistant 
            medicalHistory={patient.medicalHistory} 
            currentSymptoms={patient.currentSymptoms} 
        />
        <HistorySummary patientHistory={patient.medicalHistory} />
        <RecommendedSteps 
            patientId={patient.id} 
            predictedCondition={patient.predictedCondition} 
            riskScore={patient.riskScore}
        />
      </div>
    </div>
  );
}
