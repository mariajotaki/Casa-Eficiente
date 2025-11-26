
"use client"

import { PieChart, Pie } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const chartData = [
  { source: "Hidráulica", value: 55.3, fill: "var(--color-eletrica-hidraulica)" },
  { source: "Eólica", value: 14.1, fill: "var(--color-eletrica-eolica)" },
  { source: "Solar", value: 9.3, fill: "var(--color-eletrica-solar)" },
  { source: "Gás natural", value: 6.3, fill: "var(--color-eletrica-gas)" },
  { source: "Bagaço de cana", value: 4.9, fill: "var(--color-eletrica-bagaco)" },
  { source: "Lixívia", value: 2.3, fill: "var(--color-eletrica-lixivia)" },
  { source: "Nuclear", value: 2.1, fill: "var(--color-eletrica-nuclear)" },
  { source: "Importação", value: 1.5, fill: "var(--color-eletrica-importacao)" },
  { source: "Outras não renováveis", value: 1.5, fill: "var(--color-eletrica-outras-nao-renovaveis)" },
  { source: "Carvão", value: 1.3, fill: "var(--color-eletrica-carvao)" },
  { source: "Outras renováveis", value: 0.9, fill: "var(--color-eletrica-outras-renovaveis)" },
  { source: "Óleo diesel", value: 0.6, fill: "var(--color-eletrica-oleo)" },
];

const chartConfig = {
  value: {
    label: '%',
  },
  "Hidráulica": { label: "Hidráulica", color: "hsl(var(--color-eletrica-hidraulica-ref))" },
  "Eólica": { label: "Eólica", color: "hsl(var(--color-eletrica-eolica-ref))" },
  "Solar": { label: "Solar", color: "hsl(var(--color-eletrica-solar-ref))" },
  "Gás natural": { label: "Gás natural", color: "hsl(var(--color-eletrica-gas-ref))" },
  "Bagaço de cana": { label: "Bagaço de cana", color: "hsl(var(--color-eletrica-bagaco-ref))" },
  "Lixívia": { label: "Lixívia", color: "hsl(var(--color-eletrica-lixivia-ref))" },
  "Nuclear": { label: "Nuclear", color: "hsl(var(--color-eletrica-nuclear-ref))" },
  "Importação": { label: "Importação", color: "hsl(var(--color-eletrica-importacao-ref))" },
  "Outras não renováveis": { label: "Outras não renováveis", color: "hsl(var(--color-eletrica-outras-nao-renovaveis-ref))" },
  "Carvão": { label: "Carvão", color: "hsl(var(--color-eletrica-carvao-ref))" },
  "Outras renováveis": { label: "Outras renováveis", color: "hsl(var(--color-eletrica-outras-renovaveis-ref))" },
  "Óleo diesel": { label: "Óleo diesel", color: "hsl(var(--color-eletrica-oleo-ref))" },
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = (props: any) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent, index, value } = props;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  let x = cx + radius * Math.cos(-midAngle * RADIAN);
  let y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (value === 0.6) {
    y -= 5;
  }

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${(percent * 100).toFixed(1)}%`}
    </text>
  );
};

export function ElectricalMatrixChart() {
    return (
        <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square h-full max-h-[450px]"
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
                    labelLine={false}
                    label={renderCustomizedLabel}
                >
                </Pie>
                <div className="mt-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Legenda</p>
                </div>
                <ChartLegend
                    content={<ChartLegendContent nameKey="source" />}
                    className="mt-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-1"
                />
            </PieChart>
        </ChartContainer>
    );
}

