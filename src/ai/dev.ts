import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-patient-history.ts';
import '@/ai/flows/generate-recommended-next-steps.ts';
import '@/ai/flows/suggest-diagnoses-from-symptoms.ts';