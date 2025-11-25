"use client";

import { useState } from 'react';
import { useEnergy } from '@/hooks/use-energy-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, PieChart, Bar, Pie } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { calculateApplianceConsumption, calculateRoomConsumption } from '@/lib/calculations';
import { SavingsTips } from './components/savings-tips';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

export default function ReportsPage() {
  const { rooms, appliances, totalConsumption, estimatedCost } = useEnergy();
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const chartData = rooms.map(room => ({
    room: room.name,
    consumption: parseFloat(calculateRoomConsumption(room.id, appliances).toFixed(2)),
    fill: `hsl(${Math.random() * 360}, 70%, 50%)`,
  }));

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  const selectedRoomAppliances = appliances
    .filter(a => a.roomId === selectedRoomId)
    .map(app => ({
      ...app,
      consumption: calculateApplianceConsumption(app),
    }))
    .sort((a, b) => b.consumption - a.consumption);
  
  const highestConsumptionAppliance = selectedRoomAppliances.length > 0 ? selectedRoomAppliances[0] : null;

  const chartConfig = {
    consumption: {
      label: 'Consumo (kWh)',
      color: 'hsl(var(--primary))',
    },
  };
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold font-headline">Relatórios de Consumo</h1>
        <Button onClick={handlePrint} variant="outline"><Printer className="mr-2 h-4 w-4" /> Exportar / Imprimir</Button>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="per-room">Por Cômodo</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Resumo Mensal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Consumo Total</span>
                  <span className="font-bold">{totalConsumption.toFixed(2)} kWh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Custo Estimado</span>
                  <span className="font-bold">{estimatedCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Consumo por Cômodo (kWh/mês)</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
                  <BarChart accessibilityLayer data={chartData}>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="consumption" fill="var(--color-consumption)" radius={4} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Distribuição do Consumo</CardTitle>
                <CardDescription>Percentual de consumo por cômodo</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <ChartContainer config={chartConfig} className="h-[300px] w-full max-w-lg">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="consumption" hideLabel />} />
                    <Pie data={chartData} dataKey="consumption" nameKey="room" cx="50%" cy="50%" />
                    <ChartLegend content={<ChartLegendContent />} />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="per-room" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Análise por Cômodo</CardTitle>
              <CardDescription>Selecione um cômodo para ver detalhes e obter dicas de economia.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Select onValueChange={setSelectedRoomId}>
                <SelectTrigger className="w-full md:w-[300px]">
                  <SelectValue placeholder="Selecione um cômodo" />
                </SelectTrigger>
                <SelectContent>
                  {rooms.map(room => (
                    <SelectItem key={room.id} value={room.id}>{room.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {selectedRoom && (
                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Consumo dos Eletrodomésticos</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Eletrodoméstico</TableHead>
                                    <TableHead className="text-right">Consumo Mensal</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {selectedRoomAppliances.map(app => (
                                    <TableRow key={app.id}>
                                        <TableCell>{app.name}</TableCell>
                                        <TableCell className="text-right">{app.consumption.toFixed(2)} kWh</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <div>
                        {highestConsumptionAppliance && (
                            <Card className="mb-6 bg-amber-50 border-amber-200">
                                <CardHeader>
                                    <CardTitle className="text-lg">Maior Vilão do Consumo</CardTitle>
                                    <CardDescription>Neste cômodo, o item que mais consome é:</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-2xl font-bold text-amber-800">{highestConsumptionAppliance.name}</p>
                                    <p className="font-semibold">{highestConsumptionAppliance.consumption.toFixed(2)} kWh/mês</p>
                                </CardContent>
                            </Card>
                        )}
                        <SavingsTips roomId={selectedRoom.id} />
                    </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
