
"use client"

import { PieChart, Pie } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const chartData = [
  { source: "Petróleo e Derivados", value: 35.7, fill: "var(--color-oil)" },
  { source: "Cana de Açúcar", value: 16.0, fill: "var(--color-biomass)" },
  { source: "Hidráulica", value: 11.8, fill: "var(--color-hydro)" },
  { source: "Gás Natural", value: 10.8, fill: "var(--color-gas)" },
  { source: "Lenha e Carvão Vegetal", value: 8.8, fill: "var(--color-wood)" },
  { source: "Outras Renováveis", value: 8.8, fill: "var(--color-other-renew)" },
  { source: "Carvão Mineral", value: 4.6, fill: "var(--color-coal)" },
  { source: "Nuclear", value: 1.2, fill: "var(--color-nuclear)" },
  { source: "Outras não Renováveis", value: 2.2, fill: "var(--color-other-non-renew)" }
];

const chartConfig = {
  value: {
    label: '%',
  },
  'Petróleo e Derivados': { label: 'Petróleo e Derivados', color: 'hsl(var(--chart-1))' },
  'Cana de Açúcar': { label: 'Cana de Açúcar', color: 'hsl(var(--chart-2))' },
  'Hidráulica': { label: 'Hidráulica', color: 'hsl(var(--chart-3))' },
  'Gás Natural': { label: 'Gás Natural', color: 'hsl(var(--chart-4))' },
  'Lenha e Carvão Vegetal': { label: 'Lenha e Carvão Vegetal', color: 'hsl(var(--chart-5))' },
  'Outras Renováveis': { label: 'Outras Renováveis', color: 'hsl(var(--muted))' },
  'Carvão Mineral': { label: 'Carvão Mineral', color: 'hsl(var(--muted))' },
  'Nuclear': { label: 'Nuclear', color: 'hsl(var(--muted))' },
  'Outras não Renováveis': { label: 'Outras não Renováveis', color: 'hsl(var(--muted))' },
};

export function EnergyMatrixChart() {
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
