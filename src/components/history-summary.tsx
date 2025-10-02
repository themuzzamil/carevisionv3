'use client';

import { useState } from 'react';
import { ClipboardList, Sparkles } from 'lucide-react';
import { summarizePatientHistory } from '@/ai/flows/summarize-patient-history';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface HistorySummaryProps {
  patientHistory: string;
}

export function HistorySummary({ patientHistory }: HistorySummaryProps) {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);
    setSummary(null);
    setError(null);
    setIsDialogOpen(true);
    
    try {
      const result = await summarizePatientHistory({ patientHistory });
      setSummary(result.summary);
    } catch (e) {
      setError('Failed to generate summary. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6" />
          Patient Medical History
        </CardTitle>
        <CardDescription>
          Full medical history record for the patient.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="max-h-48 overflow-y-auto rounded-md border bg-muted/50 p-4 text-sm">
          <p className="whitespace-pre-wrap">{patientHistory}</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleSummarize} disabled={loading} className="w-full sm:w-auto">
              <Sparkles className="mr-2 h-4 w-4" />
              Summarize with AI
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle>AI-Generated History Summary</DialogTitle>
              <DialogDescription>
                A concise summary of the patient's medical history.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              {loading && <p>Generating summary...</p>}
              {error && <p className="text-destructive">{error}</p>}
              {summary && <p className="whitespace-pre-wrap">{summary}</p>}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
