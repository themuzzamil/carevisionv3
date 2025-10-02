'use server';

/**
 * @fileOverview Generates recommended next steps based on the predicted condition and risk score.
 *
 * - generateRecommendedNextSteps - A function that generates recommended next steps for a patient.
 * - GenerateRecommendedNextStepsInput - The input type for the generateRecommendedNextSteps function.
 * - GenerateRecommendedNextStepsOutput - The return type for the generateRecommendedNextSteps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecommendedNextStepsInputSchema = z.object({
  predictedCondition: z
    .string()
    .describe('The predicted health condition of the patient.'),
  riskScore: z.number().describe('The risk score associated with the condition.'),
  patientId: z.string().describe('The patient ID.'),
});

export type GenerateRecommendedNextStepsInput = z.infer<
  typeof GenerateRecommendedNextStepsInputSchema
>;

const GenerateRecommendedNextStepsOutputSchema = z.object({
  patientID: z.string().describe('The ID of the patient.'),
  riskScore: z.number().describe('The risk score for the predicted condition.'),
  predictedCondition: z.string().describe('The predicted condition.'),
  recommendedNextStep: z
    .string()
    .describe('The recommended next step for the patient.'),
});

export type GenerateRecommendedNextStepsOutput = z.infer<
  typeof GenerateRecommendedNextStepsOutputSchema
>;

export async function generateRecommendedNextSteps(
  input: GenerateRecommendedNextStepsInput
): Promise<GenerateRecommendedNextStepsOutput> {
  return generateRecommendedNextStepsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecommendedNextStepsPrompt',
  input: {schema: GenerateRecommendedNextStepsInputSchema},
  output: {schema: GenerateRecommendedNextStepsOutputSchema},
  prompt: `You are an AI assistant for Care Vision, a web-based healthcare platform.
  Based on the predicted condition: {{{predictedCondition}}} and risk score: {{{riskScore}}},
  generate a recommended next step for the patient. Include the patientID, riskScore, and predictedCondition in the output.

  Return the result in JSON format:
  { patientID, riskScore, predictedCondition, recommendedNextStep }`,
});

const generateRecommendedNextStepsFlow = ai.defineFlow(
  {
    name: 'generateRecommendedNextStepsFlow',
    inputSchema: GenerateRecommendedNextStepsInputSchema,
    outputSchema: GenerateRecommendedNextStepsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
