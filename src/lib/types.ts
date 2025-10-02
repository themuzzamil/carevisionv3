export type Patient = {
  id: string;
  name: string;
  avatarId: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodType: string;
  medicalHistory: string;
  currentSymptoms: string;
  riskScore: number;
  predictedCondition: string;
  vitals: Vitals[];
};

export type DiagnosisSuggestion = {
  condition: string;
  likelihood: number;
  rationale: string;
};

export type RecommendedNextSteps = {
  patientID: string;
  riskScore: number;
  predictedCondition: string;
  recommendedNextStep: string;
};

export type Vitals = {
  month: string;
  heartRate: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  temperature: number;
};
