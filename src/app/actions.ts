'use server';

import { runAnalysis } from '@/lib/ai';

export async function runAnalysisAction(symptoms: string, reportSummary: string) {
  return await runAnalysis(symptoms, reportSummary);
}
