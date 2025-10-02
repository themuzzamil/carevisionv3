'use client';

import { useState } from 'react';
import { Forward, Lightbulb } from 'lucide-react';
import { generateRecommendedNextSteps } from '@/ai/flows/generate-recommended-next-steps';
import type { RecommendedNextSteps as RecommendedNextStepsType } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface RecommendedStepsProps {
  patientId: string;
  predictedCondition: string;
  riskScore: number;
}

export function RecommendedSteps({ patientId, predictedCondition, riskScore }: RecommendedStepsProps) {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendedNextStepsType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setRecommendation(null);
    setError(null);

    try {
      const result = await generateRecommendedNextSteps({ patientId, predictedCondition, riskScore });
      setRecommendation(result);
    } catch (e) {
      setError('Failed to generate recommendations. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6" />
          AI Recommended Next Steps
        </CardTitle>
        <CardDescription>
          Generate AI-powered recommendations based on the patient's profile.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGenerate} disabled={loading} className="w-full sm:w-auto">
          {loading ? 'Generating...' : <><Forward className="mr-2 h-4 w-4" /> Generate Recommendations</>}
        </Button>
        
        {loading && <p className="mt-4">Generating recommendations...</p>}
        {error && <p className="mt-4 text-destructive">{error}</p>}

        {recommendation && (
          <div className="mt-4 rounded-md border bg-muted/50 p-4 text-sm">
            <h4 className="font-semibold mb-2">Generated Recommendation:</h4>
            <pre className="whitespace-pre-wrap bg-background p-3 rounded-md font-code">
              {JSON.stringify(recommendation, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
