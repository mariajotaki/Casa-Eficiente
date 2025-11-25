
"use client"

import { PieChart, Pie } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const chartData = [
  { source: "Petróleo e derivados", value: 34.0, fill: "var(--color-petroleo)" },
  { source: "Derivados da cana-de-açúcar", value: 16.7, fill: "var(--color-cana)" },
  { source: "Hidráulica", value: 11.6, fill: "var(--color-hidraulica)" },
  { source: "Gás natural", value: 9.6, fill: "var(--color-gas)" },
  { source: "Lenha e carvão vegetal", value: 8.5, fill: "var(--color-lenha)" },
  { source: "Outras renováveis", value: 8.1, fill: "var(--color-outras-renovaveis)" },
  { source: "Eólica e solar", value: 5.1, fill: "var(--color-eolica-solar)" },
  { source: "Carvão mineral", value: 4.5, fill: "var(--color-carvao)" },
  { source: "Nuclear", value: 1.3, fill: "var(--color-nuclear)" },
  { source: "Outras não renováveis", value: 0.6, fill: "var(--color-outras-nao-renovaveis)" }
];

const chartConfig = {
  value: {
    label: '%',
  },
  "Petróleo e derivados": { label: 'Petróleo e derivados', color: 'hsl(var(--chart-1))' },
  "Derivados da cana-de-açúcar": { label: 'Derivados da cana-de-açúcar', color: 'hsl(var(--chart-2))' },
  "Hidráulica": { label: 'Hidráulica', color: 'hsl(var(--chart-3))' },
  "Gás natural": { label: 'Gás natural', color: 'hsl(var(--chart-4))' },
  "Lenha e carvão vegetal": { label: 'Lenha e carvão vegetal', color: 'hsl(var(--chart-5))' },
  "Outras renováveis": { label: 'Outras renováveis', color: 'hsl(var(--accent))' },
  "Eólica e solar": { label: 'Eólica e solar', color: 'hsl(var(--primary))' },
  "Carvão mineral": { label: 'Carvão mineral', color: 'hsl(var(--secondary))' },
  "Nuclear": { label: 'Nuclear', color: 'hsl(var(--muted))' },
  "Outras não renováveis": { label: 'Outras não renováveis', color: 'hsl(var(--foreground))' },
};

export function EnergyMatrixChart() {
    return (
        <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square h-full max-h-[400px]"
        >
            <PieChart>
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="source"
                    innerRadius={60}
                    strokeWidth={5}
                    label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
                    labelLine={false}
                >
                </Pie>
                <ChartLegend
                    content={<ChartLegendContent nameKey="source" />}
                    className="-mt-4 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                />
            </PieChart>
        </ChartContainer>
    );
}
