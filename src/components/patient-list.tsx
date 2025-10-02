'use client';

import type { Patient } from '@/lib/types';
import { cn } from '@/lib/utils';

interface PatientListProps {
  patients: Patient[];
  selectedPatientId: string | null;
  onSelectPatient: (id: string) => void;
}

export function PatientList({ patients, selectedPatientId, onSelectPatient }: PatientListProps) {
  return (
    <div className="p-2 space-y-2">
      {patients.map((patient) => (
        <div
          key={patient.id}
          onClick={() => onSelectPatient(patient.id)}
          className={cn(
            'p-3 rounded-lg cursor-pointer transition-colors',
            selectedPatientId === patient.id
              ? 'bg-blue-100 border-l-4 border-blue-500'
              : 'hover:bg-gray-50'
          )}
        >
          <p className="font-semibold text-gray-800">{patient.name}</p>
          <p className="text-sm text-gray-500">Age: {patient.age}</p>
        </div>
      ))}
    </div>
  );
}
