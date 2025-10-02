import Link from 'next/link';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { patients } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export function PatientTable() {
  const getRiskBadgeVariant = (score: number) => {
    if (score > 75) return 'destructive';
    if (score > 50) return 'secondary';
    return 'default';
  };

  const getAvatarUrl = (avatarId: string) => {
    return PlaceHolderImages.find(img => img.id === avatarId)?.imageUrl || '';
  };
  
  const getAvatarHint = (avatarId: string) => {
    return PlaceHolderImages.find(img => img.id === avatarId)?.imageHint || '';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Patient Overview</CardTitle>
        <CardDescription>A list of current patients and their risk profiles.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead className="hidden sm:table-cell">Gender</TableHead>
              <TableHead className="hidden md:table-cell">Age</TableHead>
              <TableHead>Risk Score</TableHead>
              <TableHead>Predicted Condition</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id} className="cursor-pointer">
                <TableCell>
                  <Link href={`/dashboard/patient/${patient.id}`} className="flex items-center gap-4 font-medium hover:underline">
                    <Avatar>
                      <AvatarImage src={getAvatarUrl(patient.avatarId)} alt={patient.name} data-ai-hint={getAvatarHint(patient.avatarId)} />
                      <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {patient.name}
                  </Link>
                </TableCell>
                <TableCell className="hidden sm:table-cell">{patient.gender}</TableCell>
                <TableCell className="hidden md:table-cell">{patient.age}</TableCell>
                <TableCell>
                  <Badge variant={getRiskBadgeVariant(patient.riskScore)} className={cn(getRiskBadgeVariant(patient.riskScore) === 'default' && 'bg-emerald-500 hover:bg-emerald-600 text-white')}>
                    {patient.riskScore}
                  </Badge>
                </TableCell>
                <TableCell>{patient.predictedCondition}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
