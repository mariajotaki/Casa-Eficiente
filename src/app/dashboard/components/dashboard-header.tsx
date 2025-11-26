
"use client";

import { useEnergy } from '@/hooks/use-energy-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TARIFF_FLAG_OPTIONS, TariffFlag } from '@/lib/types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Info, Plus, Equal } from 'lucide-react';


export function DashboardHeader() {
  const { 
    totalConsumption,
    estimatedCost,
    baseKwhPrice,
    setBaseKwhPrice,
    tariffFlag,
    setTariffFlag,
    effectiveKwhPrice,
    tariffCost,
  } = useEnergy();

  return (
    <header className="border-b p-4">
      <TooltipProvider>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
          {/* Card Consumo Total */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Consumo Total</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalConsumption.toFixed(2)} kWh</div>
              <p className="text-xs text-muted-foreground">estimado por mês</p>
            </CardContent>
          </Card>
          
          {/* Card Custo Estimado */}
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

          {/* Coluna de Configuração de Preço */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-end gap-4">
                <div className="space-y-2">
                  <Label htmlFor="kwh-price">Preço do kWh (base)</Label>
                  <Input 
                    id="kwh-price" 
                    type="number"
                    value={baseKwhPrice}
                    onChange={(e) => setBaseKwhPrice(parseFloat(e.target.value) || 0)}
                    step="0.01"
                    placeholder="0,75"
                  />
                  <p className="text-xs text-muted-foreground">
                    Valor base da sua região.
                  </p>
                </div>
                
                <div className="flex items-center justify-center pb-9">
                    <Plus className="h-5 w-5 text-muted-foreground" />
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
                          <div className="flex items-center gap-2">
                            <span>{option.label}</span>
                             <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="h-4 w-4 text-muted-foreground" />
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
                   <p className="text-xs text-muted-foreground">Acréscimo de {tariffCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 5 })}</p>
                </div>
            </div>
             <div className="flex items-center justify-end mt-4 text-sm font-medium">
                <Equal className="h-4 w-4 text-muted-foreground mr-2" />
                <span className="text-muted-foreground mr-1">Preço Final do kWh:</span>
                <span className="font-bold text-lg">{effectiveKwhPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 5 })}</span>
            </div>
          </div>
        </div>
      </TooltipProvider>
    </header>
  );
}
