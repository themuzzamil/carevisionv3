import type { Patient } from './types';

export const patients: Patient[] = [
  {
    id: 'p001',
    name: 'Sarah Johnson',
    avatarId: 'patient1',
    age: 45,
    gender: 'Female',
    bloodType: 'O+',
    riskScore: 78,
    predictedCondition: 'Type 2 Diabetes',
    medicalHistory:
      'Patient has a history of hypertension and high cholesterol, managed with medication. Family history of diabetes (mother). Reports a sedentary lifestyle and a diet high in processed foods. BMI is 31.2 (obese). Last check-up 6 months ago showed elevated fasting glucose levels.',
    currentSymptoms: 'Frequent urination, increased thirst, unexplained weight loss, and fatigue.',
    vitals: [
        { month: 'Jan', heartRate: 72, bloodPressureSystolic: 130, bloodPressureDiastolic: 85, temperature: 98.6 },
        { month: 'Feb', heartRate: 75, bloodPressureSystolic: 132, bloodPressureDiastolic: 86, temperature: 98.7 },
        { month: 'Mar', heartRate: 74, bloodPressureSystolic: 135, bloodPressureDiastolic: 88, temperature: 98.5 },
        { month: 'Apr', heartRate: 76, bloodPressureSystolic: 138, bloodPressureDiastolic: 90, temperature: 98.8 },
        { month: 'May', heartRate: 78, bloodPressureSystolic: 140, bloodPressureDiastolic: 91, temperature: 98.6 },
        { month: 'Jun', heartRate: 80, bloodPressureSystolic: 142, bloodPressureDiastolic: 92, temperature: 98.9 },
    ]
  },
  {
    id: 'p002',
    name: 'Michael Smith',
    avatarId: 'patient2',
    age: 62,
    gender: 'Male',
    bloodType: 'A-',
    riskScore: 65,
    predictedCondition: 'Coronary Artery Disease',
    medicalHistory:
      'Long-term smoker (20+ years), quit 2 years ago. Diagnosed with hyperlipidemia. Reports occasional chest pain (angina) during physical exertion, which subsides with rest. Father had a myocardial infarction at age 65. Patient is on statin therapy.',
    currentSymptoms: 'Shortness of breath, chest tightness during walks, and occasional dizziness.',
    vitals: [
        { month: 'Jan', heartRate: 68, bloodPressureSystolic: 140, bloodPressureDiastolic: 90, temperature: 98.5 },
        { month: 'Feb', heartRate: 70, bloodPressureSystolic: 141, bloodPressureDiastolic: 92, temperature: 98.6 },
        { month: 'Mar', heartRate: 72, bloodPressureSystolic: 145, bloodPressureDiastolic: 94, temperature: 98.4 },
        { month: 'Apr', heartRate: 71, bloodPressureSystolic: 148, bloodPressureDiastolic: 95, temperature: 98.7 },
        { month: 'May', heartRate: 73, bloodPressureSystolic: 150, bloodPressureDiastolic: 96, temperature: 98.5 },
        { month: 'Jun', heartRate: 75, bloodPressureSystolic: 152, bloodPressureDiastolic: 98, temperature: 98.8 },
    ]
  },
  {
    id: 'p003',
    name: 'Emily Davis',
    avatarId: 'patient3',
    age: 34,
    gender: 'Female',
    bloodType: 'B+',
    riskScore: 45,
    predictedCondition: 'Migraine with Aura',
    medicalHistory:
      'Patient has a history of recurrent headaches since adolescence. Describes them as pulsating, often on one side of the head, and accompanied by visual disturbances (auras) like flashing lights. No significant family history of neurological disorders. Patient has tried over-the-counter pain relievers with limited success.',
    currentSymptoms: 'Severe throbbing headache, sensitivity to light and sound, nausea, and seeing zig-zag patterns before the headache begins.',
    vitals: [
        { month: 'Jan', heartRate: 65, bloodPressureSystolic: 110, bloodPressureDiastolic: 70, temperature: 98.7 },
        { month: 'Feb', heartRate: 66, bloodPressureSystolic: 112, bloodPressureDiastolic: 71, temperature: 98.6 },
        { month: 'Mar', heartRate: 64, bloodPressureSystolic: 111, bloodPressureDiastolic: 70, temperature: 98.5 },
        { month: 'Apr', heartRate: 67, bloodPressureSystolic: 115, bloodPressureDiastolic: 72, temperature: 98.8 },
        { month: 'May', heartRate: 68, bloodPressureSystolic: 114, bloodPressureDiastolic: 71, temperature: 98.6 },
        { month: 'Jun', heartRate: 66, bloodPressureSystolic: 113, bloodPressureDiastolic: 70, temperature: 98.9 },
    ]
  },
  {
    id: 'p004',
    name: 'David Chen',
    avatarId: 'patient4',
    age: 50,
    gender: 'Male',
    bloodType: 'AB+',
    riskScore: 22,
    predictedCondition: 'Seasonal Allergies',
    medicalHistory:
      'Patient reports seasonal symptoms of sneezing, nasal congestion, and itchy eyes, primarily during spring and fall. Symptoms have been present for the last 10 years. No history of asthma or other respiratory conditions. Uses an over-the-counter antihistamine as needed.',
    currentSymptoms: 'Sneezing, runny nose, watery and itchy eyes, and sinus pressure.',
    vitals: [
        { month: 'Jan', heartRate: 60, bloodPressureSystolic: 120, bloodPressureDiastolic: 80, temperature: 98.6 },
        { month: 'Feb', heartRate: 62, bloodPressureSystolic: 121, bloodPressureDiastolic: 81, temperature: 98.7 },
        { month: 'Mar', heartRate: 61, bloodPressureSystolic: 122, bloodPressureDiastolic: 80, temperature: 98.5 },
        { month: 'Apr', heartRate: 63, bloodPressureSystolic: 120, bloodPressureDiastolic: 79, temperature: 98.8 },
        { month: 'May', heartRate: 64, bloodPressureSystolic: 123, bloodPressureDiastolic: 82, temperature: 98.6 },
        { month: 'Jun', heartRate: 62, bloodPressureSystolic: 121, bloodPressureDiastolic: 81, temperature: 98.9 },
    ]
  },
];
