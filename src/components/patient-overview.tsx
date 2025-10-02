import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Patient } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface PatientOverviewProps {
  patient: Patient;
}

export function PatientOverview({ patient }: PatientOverviewProps) {
  const getAvatarUrl = (avatarId: string) => {
    return PlaceHolderImages.find(img => img.id === avatarId)?.imageUrl || '';
  };

  const getAvatarHint = (avatarId: string) => {
    return PlaceHolderImages.find(img => img.id === avatarId)?.imageHint || '';
  };
  
  const getRiskBadgeVariant = (score: number) => {
    if (score > 75) return 'destructive';
    if (score > 50) return 'secondary';
    return 'default';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
        <Avatar className="h-20 w-20">
          <AvatarImage src={getAvatarUrl(patient.avatarId)} alt={patient.name} data-ai-hint={getAvatarHint(patient.avatarId)} />
          <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-2xl font-headline">{patient.name}</CardTitle>
          <p className="text-muted-foreground">Patient ID: {patient.id}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium">Age</p>
            <p className="text-muted-foreground">{patient.age}</p>
          </div>
          <div>
            <p className="font-medium">Gender</p>
            <p className="text-muted-foreground">{patient.gender}</p>
          </div>
          <div>
            <p className="font-medium">Blood Type</p>
            <p className="text-muted-foreground">{patient.bloodType}</p>
          </div>
          <div>
            <p className="font-medium">Risk Score</p>
            <Badge variant={getRiskBadgeVariant(patient.riskScore)} className={getRiskBadgeVariant(patient.riskScore) === 'default' ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : ''}>
              {patient.riskScore}
            </Badge>
          </div>
        </div>
        <div>
            <p className="font-medium">Predicted Condition</p>
            <p className="text-muted-foreground">{patient.predictedCondition}</p>
        </div>
      </CardContent>
    </Card>
  );
}
