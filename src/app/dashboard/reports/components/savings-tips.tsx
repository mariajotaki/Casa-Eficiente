"use client";

import { useState } from 'react';
import { useEnergy } from '@/hooks/use-energy-store';
import { calculateRoomConsumption } from '@/lib/calculations';
import { generateTipsAction } from '@/app/actions/generate-tips-action';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Lightbulb, Loader2 } from 'lucide-react';
import { EnergyConsumptionInput, EnergySavingTipsOutput } from '@/ai/flows/generate-energy-saving-tips';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface SavingsTipsProps {
  roomId: string;
}

export function SavingsTips({ roomId }: SavingsTipsProps) {
  const { rooms, appliances, effectiveKwhPrice } = useEnergy();
  const [tips, setTips] = useState<EnergySavingTipsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateTips = async () => {
    setIsLoading(true);
    setError(null);
    setTips(null);

    const roomConsumption: Record<string, number> = {};
    rooms.forEach(room => {
      roomConsumption[room.name] = calculateRoomConsumption(room.id, appliances);
    });

    const applianceConsumption: Record<string, number> = {};
    appliances.forEach(app => {
      const consumption = (app.power * app.usageHours * 30) / 1000;
      applianceConsumption[app.name] = (applianceConsumption[app.name] || 0) + consumption;
    });

    const totalConsumption = Object.values(roomConsumption).reduce((sum, current) => sum + current, 0);

    const input: EnergyConsumptionInput = {
      totalConsumption,
      roomConsumption,
      applianceConsumption,
      kwhPrice: effectiveKwhPrice,
    };

    const result = await generateTipsAction(input);

    if (result.data) {
      setTips(result.data);
    } else {
      setError(result.error || 'Ocorreu um erro desconhecido.');
    }
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Plano de Economia</CardTitle>
        <CardDescription>Gere dicas personalizadas com IA para reduzir seu consumo.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleGenerateTips} disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
          {isLoading ? 'Gerando Dicas...' : 'Gerar Dicas de Economia'}
        </Button>

        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {tips && (
          <div className="mt-6 space-y-4">
            <h3 className="font-semibold">Dicas Geradas:</h3>
            <Accordion type="single" collapsible className="w-full">
              {tips.overallTips.length > 0 && (
                <AccordionItem value="geral">
                  <AccordionTrigger>Dicas Gerais</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc pl-5 space-y-2">
                      {tips.overallTips.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              )}
              {Object.keys(tips.roomSpecificTips).length > 0 && (
                <AccordionItem value="comodos">
                  <AccordionTrigger>Dicas por Cômodo</AccordionTrigger>
                  <AccordionContent>
                    {Object.entries(tips.roomSpecificTips).map(([room, roomTips]) => (
                        <div key={room} className="mb-3">
                            <h4 className="font-semibold">{room}</h4>
                            <ul className="list-disc pl-5 space-y-1 mt-1">
                                {roomTips.map((tip, i) => <li key={i}>{tip}</li>)}
                            </ul>
                        </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              )}
              {Object.keys(tips.applianceSpecificTips).length > 0 && (
                <AccordionItem value="aparelhos">
                  <AccordionTrigger>Dicas por Eletrodoméstico</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc pl-5 space-y-2">
                        {Object.entries(tips.applianceSpecificTips).map(([appliance, tip]) => (
                            <li key={appliance}><strong>{appliance}:</strong> {tip}</li>
                        ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
            <Card className="bg-primary/20 border-primary/40">
                <CardHeader>
                    <CardTitle>Economia Estimada</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold text-primary-foreground">
                        {tips.estimatedSavings.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                    <p className="text-sm text-muted-foreground">por mês, seguindo estas dicas.</p>
                </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
