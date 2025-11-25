"use client"

import { PieChart, Pie } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const chartData = [
  { source: 'Hidrelétrica', value: 62.9, fill: 'var(--color-hydro)' },
  { source: 'Gás Natural', value: 9.3, fill: 'var(--color-gas)' },
  { source: 'Eólica', value: 10.9, fill: 'var(--color-wind)' },
  { source: 'Biomassa', value: 8.4, fill: 'var(--color-biomass)' },
  { source: 'Solar', value: 4.6, fill: 'var(--color-solar)' },
  { source: 'Outras', value: 3.9, fill: 'var(--color-other)' },
];

const chartConfig = {
  value: {
    label: '%',
  },
  hydro: { label: 'Hidrelétrica', color: 'hsl(var(--chart-1))' },
  gas: { label: 'Gás Natural', color: 'hsl(var(--chart-2))' },
  wind: { label: 'Eólica', color: 'hsl(var(--chart-3))' },
  biomass: { label: 'Biomassa', color: 'hsl(var(--chart-4))' },
  solar: { label: 'Solar', color: 'hsl(var(--chart-5))' },
  other: { label: 'Outras', color: 'hsl(var(--muted))' },
};

export function MatrixChart() {
    return (
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
                <Pie data={chartData} dataKey="value" nameKey="source" cx="50%" cy="50%" innerRadius={60} />
                <ChartLegend content={<ChartLegendContent />} />
            </PieChart>
        </ChartContainer>
    );
}
