
"use client"

import { PieChart, Pie } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const chartData = [
  { source: "Petróleo e derivados", value: 34.0, fill: "var(--color-oil)" },
  { source: "Derivados da cana-de-açúcar", value: 16.7, fill: "var(--color-biomass)" },
  { source: "Hidráulica", value: 11.6, fill: "var(--color-hydro)" },
  { source: "Gás natural", value: 9.6, fill: "var(--color-gas)" },
  { source: "Lenha e carvão vegetal", value: 8.5, fill: "var(--color-wood)" },
  { source: "Outras renováveis", value: 8.1, fill: "var(--color-other-renew)" },
  { source: "Eólica e solar", value: 5.1, fill: "var(--color-solar)" },
  { source: "Carvão mineral", value: 4.5, fill: "var(--color-coal)" },
  { source: "Nuclear", value: 1.3, fill: "var(--color-nuclear)" },
  { source: "Outras não renováveis", value: 0.6, fill: "var(--color-other-non-renew)" }
];

const chartConfig = {
  value: {
    label: '%',
  },
  'Petróleo e derivados': { label: 'Petróleo e derivados', color: 'hsl(var(--chart-1))' },
  'Derivados da cana-de-açúcar': { label: 'Derivados da cana-de-açúcar', color: 'hsl(var(--chart-2))' },
  'Hidráulica': { label: 'Hidráulica', color: 'hsl(var(--chart-3))' },
  'Gás natural': { label: 'Gás natural', color: 'hsl(var(--chart-4))' },
  'Lenha e carvão vegetal': { label: 'Lenha e carvão vegetal', color: 'hsl(var(--chart-5))' },
  'Outras renováveis': { label: 'Outras renováveis', color: 'hsl(var(--muted))' },
  'Eólica e solar': { label: 'Eólica e solar', color: 'hsl(var(--muted))' },
  'Carvão mineral': { label: 'Carvão mineral', color: 'hsl(var(--muted))' },
  'Nuclear': { label: 'Nuclear', color: 'hsl(var(--muted))' },
  'Outras não renováveis': { label: 'Outras não renováveis', color: 'hsl(var(--muted))' },
};

export function EnergyMatrixChart() {
    return (
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="source" />} />
                <Pie data={chartData} dataKey="value" nameKey="source" cx="50%" cy="50%" innerRadius={60} label={({ percent }) => `${(percent * 100).toFixed(1)}%`} labelLine={false}/>
                <ChartLegend content={<ChartLegendContent nameKey="source" />} />
            </PieChart>
        </ChartContainer>
    );
}
