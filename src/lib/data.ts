import type { Patient, ClinicalRecord } from './types';

export const patients: Patient[] = [
  {
    id: 'p001',
    name: 'Sarah Johnson',
    age: 45,
    contact: '555-0101',
    address: '123 Health St, Wellness City',
  },
  {
    id: 'p002',
    name: 'Michael Smith',
    age: 62,
    contact: '555-0102',
    address: '456 Care Ave, Remedy Town',
  },
];

export const clinicalRecords: ClinicalRecord[] = [
    {
        id: 'rec001',
        patientId: 'p001',
        timestamp: '2023-10-26T10:00:00Z',
        symptoms: 'Patient reports severe headache for 48 hours, fever of 102°F, and nausea.',
        report_metadata: [{ url: 'https://example.com/report1.pdf', name: 'Blood Test Results' }],
        ai_analysis: {
            key_findings: ['Elevated white blood cell count', 'Signs of inflammation'],
            suggested_diagnoses: ['Meningitis', 'Viral Infection'],
            recommended_tests: ['Lumbar puncture', 'MRI of the brain'],
            alert_level: 'HIGH',
        }
    }
];
