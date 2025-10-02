'use client';

import { useState } from 'react';
import { Plus, BrainCircuit, Upload, Stethoscope } from 'lucide-react';
import { diagnoseFromReportsAndSymptoms } from '@/ai/flows/diagnose-from-reports-and-symptoms';
import type { DiagnosisSuggestion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function AddPatientDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<DiagnosisSuggestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [reportFile, setReportFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setReportFile(event.target.files[0]);
    }
  };

  const fileToDataUri = (file: File) => {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reportFile || !symptoms) {
      setError('Please upload a report and enter symptoms.');
      return;
    }

    setLoading(true);
    setSuggestions(null);
    setError(null);

    try {
      const reportDataUri = await fileToDataUri(reportFile);
      const result = await diagnoseFromReportsAndSymptoms({ symptoms, report: reportDataUri });
      setSuggestions(result);
    } catch (e) {
      setError('Failed to get suggestions. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Patient
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Stethoscope className="h-6 w-6" />
            AI Diagnosis Assistant
          </DialogTitle>
          <DialogDescription>
            Upload a patient's past report and enter current symptoms to get AI-assisted diagnosis suggestions.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div>
                <label htmlFor="report" className="block text-sm font-medium text-gray-700">
                    Past Report
                </label>
                <div className="mt-1 flex items-center gap-2">
                    <Input id="report" name="report" type="file" onChange={handleFileChange} className="flex-grow"/>
                    <Button type="button" variant="outline" size="icon" onClick={() => document.getElementById('report')?.click()}>
                        <Upload className="h-4 w-4" />
                    </Button>
                </div>
                 {reportFile && <p className="text-sm text-muted-foreground mt-1">Selected: {reportFile.name}</p>}
            </div>
            <div>
                 <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700">
                    Current Symptoms
                </label>
                <Textarea
                    id="symptoms"
                    name="symptoms"
                    placeholder="e.g., fever, cough, headache"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    rows={4}
                    className="text-base mt-1"
                />
            </div>
            <DialogFooter>
                <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                    {loading ? 'Analyzing...' : <><BrainCircuit className="mr-2 h-4 w-4" /> Get Suggestions</>}
                </Button>
            </DialogFooter>
        </form>

        {loading && <div className="mt-4 space-y-2"><p>Analyzing symptoms and report...</p><Progress value={50} className="w-full animate-pulse" /></div>}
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
      </DialogContent>
    </Dialog>
  );
}
