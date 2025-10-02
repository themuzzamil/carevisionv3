import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'zod';

genkit({
  plugins: [googleAI()],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});

const AnalysisSchema = z.object({
  key_findings: z.array(z.string()),
  suggested_diagnoses: z.array(z.string()),
  recommended_tests: z.array(z.string()),
  alert_level: z.enum(['LOW', 'MEDIUM', 'HIGH']),
});

export async function runAnalysis(symptoms: string, reportSummary: string) {
  const prompt = `You are a specialized diagnostic support tool for physicians. Based on the provided patient data, generate a concise, structured analysis. Always state that this is a clinical suggestion, not a definitive diagnosis.
  Analyze this patient's case. Current Symptoms: ${symptoms}. Recent Report Summary: ${reportSummary}. Provide the analysis in JSON format.`;

  const llmResponse = await genkit.generate({
    prompt: prompt,
    model: 'googleai/gemini-pro',
    output: {
      format: 'json',
      schema: AnalysisSchema,
    },
  });

  return llmResponse.output();
}
