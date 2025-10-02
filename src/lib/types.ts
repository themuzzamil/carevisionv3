export type Patient = {
  id: string;
  name: string;
  age: number;
  contact: string;
  address: string;
};

export type ClinicalRecord = {
  id: string;
  patientId: string;
  timestamp: string;
  symptoms: string;
  report_metadata: {
    url: string;
    name: string;
  }[];
  ai_analysis: AIAnalysis | null;
};

export type AIAnalysis = {
  key_findings: string[];
  suggested_diagnoses: string[];
  recommended_tests: string[];
  alert_level: 'LOW' | 'MEDIUM' | 'HIGH';
}
