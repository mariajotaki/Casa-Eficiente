
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
import type { Appliance } from '@/lib/types';
import { getSavingTipForAppliance } from '@/lib/tips';

interface SavingsTipsProps {
  appliance: (Appliance & { consumption: number }) | null;
}

export function SavingsTips({ appliance }: SavingsTipsProps) {

  if (!appliance) {
    return (
      <Card className="bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><Lightbulb className="text-amber-600" /> Dica de Economia</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Adicione eletrodomésticos a este cômodo para ver o maior vilão de consumo e receber dicas.</p>
        </CardContent>
      </Card>
    );
  }

  const tip = getSavingTipForAppliance(appliance.name);

  return (
    <Card className="bg-amber-50 border-amber-200">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2"><Lightbulb className="text-amber-600" /> Maior Vilão do Consumo</CardTitle>
        <CardDescription>Neste cômodo, o item que mais consome é:</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold text-amber-800">{appliance.name}</p>
        <p className="font-semibold">{appliance.consumption.toFixed(2)} kWh/mês</p>
        <div className="mt-4 pt-4 border-t border-amber-200">
            <h4 className="font-semibold text-amber-900">Dica para economizar:</h4>
            <p className="text-sm text-amber-800/90 mt-1">{tip}</p>
        </div>
      </CardContent>
    </Card>
  );
}
