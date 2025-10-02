'use client';

import { TrendingUp } from 'lucide-react';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { Vitals } from '@/lib/types';

interface VitalsChartProps {
    vitals: Vitals[];
}

export function VitalsChart({ vitals }: VitalsChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vitals Trend</CardTitle>
        <CardDescription>Monthly average vital signs.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[250px] w-full">
          <LineChart data={vitals}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              stroke="#8884d8"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#82ca9d"
              tickLine={false}
              axisLine={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="heartRate"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
              name="Heart Rate"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="bloodPressureSystolic"
              stroke="hsl(var(--accent))"
              strokeWidth={2}
              dot={false}
              name="Systolic BP"
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none">
              Trending up for last 3 months <TrendingUp className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              Showing last 6 months of data
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
