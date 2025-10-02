'use client';

import { useState } from 'react';
import { AddPatientDialog } from '@/components/add-patient-dialog';
import { PatientList } from '@/components/patient-list';
import { PatientDashboard } from '@/components/patient-dashboard';
import { Header } from '@/components/header';
import type { Patient, ClinicalRecord } from '@/lib/types';
import { patients as mockPatients, clinicalRecords as mockRecords } from '@/lib/data';

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [clinicalRecords, setClinicalRecords] = useState<ClinicalRecord[]>(mockRecords);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  const handleAddPatient = (patient: Omit<Patient, 'id'>) => {
    const newPatient = { ...patient, id: `p${patients.length + 1}` };
    setPatients([...patients, newPatient]);
  };

  const handleAddRecord = (record: Omit<ClinicalRecord, 'id' | 'timestamp'>) => {
    const newRecord = { ...record, id: `rec${clinicalRecords.length + 1}`, timestamp: new Date().toISOString() };
    setClinicalRecords([...clinicalRecords, newRecord]);
  };

  const selectedPatient = patients.find((p) => p.id === selectedPatientId) || null;
  const selectedPatientRecords = clinicalRecords.filter(r => r.patientId === selectedPatientId);

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <div className="w-1/4 max-w-sm flex flex-col border-r bg-white">
        <div className="p-4 border-b">
          <AddPatientDialog onAddPatient={handleAddPatient} />
        </div>
        <div className="flex-1 overflow-y-auto">
          <PatientList
            patients={patients}
            selectedPatientId={selectedPatientId}
            onSelectPatient={setSelectedPatientId}
          />
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          <PatientDashboard 
            patient={selectedPatient}
            records={selectedPatientRecords}
            onAddRecord={handleAddRecord}
          />
        </main>
      </div>
    </div>
  );
}
