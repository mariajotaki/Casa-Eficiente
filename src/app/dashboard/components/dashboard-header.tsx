
"use client";

import { useEnergy } from '@/hooks/use-energy-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TARIFF_FLAG_OPTIONS, TariffFlag } from '@/lib/types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Info } from 'lucide-react';


export function DashboardHeader() {
  const { 
    totalConsumption,
    estimatedCost,
    baseKwhPrice,
    setBaseKwhPrice,
    tariffFlag,
    setTariffFlag,
    effectiveKwhPrice
  } = useEnergy();

  return (
    <header className="border-b p-4">
      <TooltipProvider>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Consumo Total</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalConsumption.toFixed(2)} kWh</div>
              <p className="text-xs text-muted-foreground">estimado por mês</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Custo Estimado</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {estimatedCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </div>
              <p className="text-xs text-muted-foreground">estimado por mês</p>
            </CardContent>
          </Card>
          <div className="space-y-2">
            <Label htmlFor="kwh-price">Preço do kWh (base)</Label>
            <Input 
              id="kwh-price" 
              type="number"
              value={baseKwhPrice}
              onChange={(e) => setBaseKwhPrice(parseFloat(e.target.value) || 0)}
              step="0.00001"
              placeholder="0,75"
            />
            <p className="text-xs text-muted-foreground">
              Preço efetivo usado no cálculo: {effectiveKwhPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="tariff-flag">Bandeira Tarifária</Label>
            <Select value={tariffFlag} onValueChange={(value: TariffFlag) => setTariffFlag(value)}>
              <SelectTrigger id="tariff-flag">
                <SelectValue placeholder="Selecione a bandeira" />
              </SelectTrigger>
              <SelectContent>
                {TARIFF_FLAG_OPTIONS.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center justify-between w-full">
                      <span>{option.label}</span>
                       <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="h-4 w-4 text-muted-foreground ml-2" />
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>{option.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
             <p className="text-xs text-muted-foreground">Atualiza o preço base com o valor da bandeira.</p>
          </div>
        </div>
      </TooltipProvider>
    </header>
  );
}
