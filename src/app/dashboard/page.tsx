import { AddPatientDialog } from '@/components/add-patient-dialog';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-end">
        <AddPatientDialog />
      </div>
    </div>
  );
}
