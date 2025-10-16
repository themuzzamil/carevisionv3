'use client';

import { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { runAnalysisAction } from '@/app/actions';
import type { Patient, ClinicalRecord, AIAnalysis } from '@/lib/types';

interface PatientDashboardProps {
  patient: Patient | null;
  records: ClinicalRecord[];
  onAddRecord: (record: Omit<ClinicalRecord, 'id' | 'timestamp'>) => void;
}

export function PatientDashboard({ patient, records, onAddRecord }: PatientDashboardProps) {
  const [currentSymptoms, setCurrentSymptoms] = useState('');
  const [reportUrl, setReportUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysis | null>(null);

  const handleRunAnalysis = async () => {
    if (!currentSymptoms) return;
    setLoading(true);
    setAnalysisResult(null);
    try {
      const result = await runAnalysisAction(currentSymptoms, reportUrl);
      setAnalysisResult(result);
      onAddRecord({
        patientId: patient!.id,
        symptoms: currentSymptoms,
        report_metadata: [{ url: reportUrl, name: 'Report URL' }],
        ai_analysis: result,
      });
    } catch (error) {
      console.error('AI Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const exportToPdf = () => {
    const dashboardElement = document.getElementById('dashboard-content');
    if (dashboardElement) {
      html2canvas(dashboardElement).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF();
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${patient?.name || 'patient'}-record.pdf`);
      });
    }
  };

  if (!patient) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-xl text-gray-500">Select a patient from the list to view their data.</p>
      </div>
    );
  }

  return (
    <div id="dashboard-content" className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row justify-between items-start">
            <div>
                <CardTitle>{patient.name}</CardTitle>
                <CardDescription>
                    {patient.age} years old | Contact: {patient.contact} | Address: {patient.address}
                </CardDescription>
            </div>
            <Button onClick={exportToPdf}>Export as PDF</Button>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>New Clinical Entry</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="symptoms" className="font-semibold">Enter Current Symptoms</label>
            <Textarea
              id="symptoms"
              value={currentSymptoms}
              onChange={(e) => setCurrentSymptoms(e.target.value)}
              placeholder="e.g., Patient reports severe headache for 48 hours..."
              className="mt-1"
            />
          </div>
          <div>
            <label htmlFor="report-url" className="font-semibold">Upload Recent Reports (URL)</label>
             <input
              id="report-url"
              type="text"
              value={reportUrl}
              onChange={(e) => setReportUrl(e.target.value)}
              placeholder="https://example.com/report.pdf"
              className="mt-1 w-full p-2 border rounded-md"
            />
          </div>
          <Button onClick={handleRunAnalysis} disabled={loading}>
            {loading ? 'Analyzing...' : 'Run AI Analysis'}
          </Button>
        </CardContent>
      </Card>
      
      {analysisResult && (
        <Card>
          <CardHeader>
            <CardTitle>AI Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-gray-50 p-4 rounded-md">{JSON.stringify(analysisResult, null, 2)}</pre>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Clinical History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {records.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(record => (
            <div key={record.id} className="p-4 border rounded-lg">
              <p><strong>Date:</strong> {new Date(record.timestamp).toLocaleString()}</p>
              <p><strong>Symptoms:</strong> {record.symptoms}</p>
              {record.report_metadata.length > 0 && <p><strong>Report:</strong> <a href={record.report_metadata[0].url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{record.report_metadata[0].name}</a></p>}
              {record.ai_analysis && <div><strong>AI Analysis:</strong><pre className="bg-gray-50 p-2 mt-1 rounded-md text-sm">{JSON.stringify(record.ai_analysis, null, 2)}</pre></div>}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
