'use server';
/**
 * @fileOverview An AI flow for suggesting diagnoses based on a list of symptoms.
 *
 * - suggestDiagnosesFromSymptoms - A function that takes a list of symptoms and returns AI-assisted diagnosis suggestions.
 * - SuggestDiagnosesFromSymptomsInput - The input type for the suggestDiagnosesFromSymptoms function.
 * - SuggestDiagnosesFromSymptomsOutput - The return type for the suggestDiagnosesFromSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDiagnosesFromSymptomsInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A comma-separated list of symptoms provided by the doctor.'),
  medicalHistory: z.string().optional().describe('The patient\'s medical history.'),
});
export type SuggestDiagnosesFromSymptomsInput = z.infer<
  typeof SuggestDiagnosesFromSymptomsInputSchema
>;

const SuggestDiagnosesFromSymptomsOutputSchema = z.array(
  z.object({
    condition: z.string().describe('The suggested diagnosis condition.'),
    likelihood: z.number().describe('The likelihood score of the condition.'),
    rationale: z.string().describe('The rationale for the suggested diagnosis.'),
  })
);
export type SuggestDiagnosesFromSymptomsOutput = z.infer<
  typeof SuggestDiagnosesFromSymptomsOutputSchema
>;

export async function suggestDiagnosesFromSymptoms(
  input: SuggestDiagnosesFromSymptomsInput
): Promise<SuggestDiagnosesFromSymptomsOutput> {
  return suggestDiagnosesFromSymptomsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDiagnosesFromSymptomsPrompt',
  input: {schema: SuggestDiagnosesFromSymptomsInputSchema},
  output: {schema: SuggestDiagnosesFromSymptomsOutputSchema},
  prompt: `You are an AI assistant to help doctors diagnose patients.

  Based on the following symptoms: {{{symptoms}}},
  and the following medical history: {{{medicalHistory}}},
  suggest a list of potential diagnoses, ranked by likelihood.

  Return a JSON array of objects, where each object has a condition (the name of the diagnosis), a likelihood (a number between 0 and 1 representing the likelihood of the diagnosis), and a rationale (a short explanation of why the diagnosis is likely).
  `,
});

const suggestDiagnosesFromSymptomsFlow = ai.defineFlow(
  {
    name: 'suggestDiagnosesFromSymptomsFlow',
    inputSchema: SuggestDiagnosesFromSymptomsInputSchema,
    outputSchema: SuggestDiagnosesFromSymptomsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
