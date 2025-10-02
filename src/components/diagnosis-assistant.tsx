'use client';

import { useState } from 'react';
import { Stethoscope, BrainCircuit } from 'lucide-react';
import { suggestDiagnosesFromSymptoms } from '@/ai/flows/suggest-diagnoses-from-symptoms';
import type { DiagnosisSuggestion } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';

interface DiagnosisAssistantProps {
  medicalHistory: string;
  currentSymptoms: string;
}

export function DiagnosisAssistant({ medicalHistory, currentSymptoms }: DiagnosisAssistantProps) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<DiagnosisSuggestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState(currentSymptoms);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setSuggestions(null);
    setError(null);

    try {
      const result = await suggestDiagnosesFromSymptoms({ symptoms, medicalHistory });
      setSuggestions(result);
    } catch (e) {
      setError('Failed to get suggestions. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Stethoscope className="h-6 w-6" />
          AI Diagnosis Assistant
        </CardTitle>
        <CardDescription>
          Enter patient symptoms to get AI-assisted diagnosis suggestions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            name="symptoms"
            placeholder="e.g., fever, cough, headache"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            rows={4}
            className="text-base"
          />
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? 'Analyzing...' : <><BrainCircuit className="mr-2 h-4 w-4" /> Get Suggestions</>}
          </Button>
        </form>

        {loading && <div className="mt-4 space-y-2"><p>Analyzing symptoms...</p><Progress value={50} className="w-full animate-pulse" /></div>}
        {error && <p className="mt-4 text-destructive">{error}</p>}
        
        {suggestions && (
          <div className="mt-6">
            <h3 className="font-semibold">Suggested Diagnoses</h3>
            <Table className="mt-2">
              <TableHeader>
                <TableRow>
                  <TableHead>Condition</TableHead>
                  <TableHead>Likelihood</TableHead>
                  <TableHead>Rationale</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suggestions.map((suggestion, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{suggestion.condition}</TableCell>
                    <TableCell>{(suggestion.likelihood * 100).toFixed(0)}%</TableCell>
                    <TableCell>{suggestion.rationale}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
