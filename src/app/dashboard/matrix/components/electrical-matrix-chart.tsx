
"use client"

import { PieChart, Pie } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const chartData = [
  { source: "Hidráulica", value: 58.9, fill: "var(--color-hydro)" },
  { source: "Eólica", value: 13.0, fill: "var(--color-wind)" },
  { source: "Biomassa", value: 8.3, fill: "var(--color-biomass)" },
  { source: "Gás Natural", value: 7.7, fill: "var(--color-gas)" },
  { source: "Solar", value: 6.9, fill: "var(--color-solar)" },
  { source: "Carvão e Derivados", value: 2.3, fill: "var(--color-coal)" },
  { source: "Petróleo e Outros Fósseis", value: 1.5, fill: "var(--color-oil)" },
  { source: "Nuclear", value: 1.3, fill: "var(--color-nuclear)" }
];

const chartConfig = {
  value: {
    label: '%',
  },
  'Hidráulica': { label: 'Hidráulica', color: 'hsl(var(--chart-1))' },
  'Eólica': { label: 'Eólica', color: 'hsl(var(--chart-2))' },
  'Biomassa': { label: 'Biomassa', color: 'hsl(var(--chart-3))' },
  'Gás Natural': { label: 'Gás Natural', color: 'hsl(var(--chart-4))' },
  'Solar': { label: 'Solar', color: 'hsl(var(--chart-5))' },
  'Carvão e Derivados': { label: 'Carvão e Derivados', color: 'hsl(var(--muted))' },
  'Petróleo e Outros Fósseis': { label: 'Petróleo e Outros Fósseis', color: 'hsl(var(--muted))' },
  'Nuclear': { label: 'Nuclear', color: 'hsl(var(--muted))' },
};

export function ElectricalMatrixChart() {
    return (
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="source" />} />
                <Pie data={chartData} dataKey="value" nameKey="source" cx="50%" cy="50%" innerRadius={60} label={({ percent }) => `${(percent * 100).toFixed(1)}%`} labelLine={false} />
                <ChartLegend content={<ChartLegendContent nameKey="source" />} />
            </PieChart>
        </ChartContainer>
    );
}
