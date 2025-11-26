
"use client"

import { PieChart, Pie, Cell, Label } from 'recharts';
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
    "Petróleo e derivados": { label: "Petróleo e derivados", color: "hsl(var(--color-petroleo-ref))" },
    "Derivados da cana-de-açúcar": { label: "Derivados da cana-de-açúcar", color: "hsl(var(--color-cana-ref))" },
    "Hidráulica": { label: "Hidráulica", color: "hsl(var(--color-hidraulica-ref))" },
    "Gás natural": { label: "Gás natural", color: "hsl(var(--color-gas-ref))" },
    "Lenha e carvão vegetal": { label: "Lenha e carvão vegetal", color: "hsl(var(--color-lenha-ref))" },
    "Outras renováveis": { label: "Outras renováveis", color: "hsl(var(--color-outras-renovaveis-ref))" },
    "Eólica e solar": { label: "Eólica e solar", color: "hsl(var(--color-eolica-solar-ref))" },
    "Carvão mineral": { label: "Carvão mineral", color: "hsl(var(--color-carvao-ref))" },
    "Nuclear": { label: "Nuclear", color: "hsl(var(--color-nuclear-ref))" },
    "Outras não renováveis": { label: "Outras não renováveis", color: "hsl(var(--color-outras-nao-renovaveis-ref))" },
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = (props: any) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent, index, value } = props;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  let x = cx + radius * Math.cos(-midAngle * RADIAN);
  let y = cy + radius * Math.sin(-midAngle * RADIAN);

  // Apply a vertical offset for the small 0.6% slice
  if (value === 0.6) {
    y -= 5; // Move label 5px up
  }

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${(percent * 100).toFixed(1)}%`}
    </text>
  );
};


export function EnergyMatrixChart() {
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
