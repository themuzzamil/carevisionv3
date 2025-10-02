'use server';
/**
 * @fileOverview An AI flow for suggesting diagnoses based on a list of symptoms and patient reports.
 *
 * - diagnoseFromReportsAndSymptoms - A function that takes a list of symptoms and patient reports and returns AI-assisted diagnosis suggestions.
 * - DiagnoseFromReportsAndSymptomsInput - The input type for the diagnoseFromReportsAndSymptoms function.
 * - DiagnoseFromReportsAndSymptomsOutput - The return type for the diagnoseFromReportsAndsymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiagnoseFromReportsAndSymptomsInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A comma-separated list of symptoms provided by the doctor.'),
  report: z
    .string()
    .describe(
      "A patient's past medical report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DiagnoseFromReportsAndSymptomsInput = z.infer<
  typeof DiagnoseFromReportsAndSymptomsInputSchema
>;

const DiagnoseFromReportsAndSymptomsOutputSchema = z.array(
  z.object({
    condition: z.string().describe('The suggested diagnosis condition.'),
    likelihood: z.number().describe('The likelihood score of the condition.'),
    rationale: z.string().describe('The rationale for the suggested diagnosis.'),
  })
);
export type DiagnoseFromReportsAndSymptomsOutput = z.infer<
  typeof DiagnoseFromReportsAndSymptomsOutputSchema
>;

export async function diagnoseFromReportsAndSymptoms(
  input: DiagnoseFromReportsAndSymptomsInput
): Promise<DiagnoseFromReportsAndSymptomsOutput> {
  return diagnoseFromReportsAndSymptomsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnoseFromReportsAndSymptomsPrompt',
  input: {schema: DiagnoseFromReportsAndSymptomsInputSchema},
  output: {schema: DiagnoseFromReportsAndSymptomsOutputSchema},
  prompt: `You are an AI assistant to help doctors diagnose patients.

  Based on the following symptoms: {{{symptoms}}},
  and the attached medical report,
  suggest a list of potential diagnoses, ranked by likelihood.

  Medical Report:
  {{media url=report}}

  Return a JSON array of objects, where each object has a condition (the name of the diagnosis), a likelihood (a number between 0 and 1 representing the likelihood of the diagnosis), and a rationale (a short explanation of why the diagnosis is likely).
  `,
});

const diagnoseFromReportsAndSymptomsFlow = ai.defineFlow(
  {
    name: 'diagnoseFromReportsAndSymptomsFlow',
    inputSchema: DiagnoseFromReportsAndSymptomsInputSchema,
    outputSchema: DiagnoseFromReportsAndSymptomsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
