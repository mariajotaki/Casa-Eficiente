"use client";

import React, { useState, useEffect } from 'react';
import { useEnergy } from '@/hooks/use-energy-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash, Pencil, X } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Appliance } from '@/lib/types';
import { calculateApplianceConsumption } from '@/lib/calculations';


interface AppliancePanelProps {
  selectedRoomId: string | null;
}

const ApplianceForm: React.FC<{ room: {id: string, name: string}, applianceToEdit?: Appliance | null, onDone: () => void }> = ({ room, applianceToEdit, onDone }) => {
    const { addAppliance, updateAppliance } = useEnergy();
    const [name, setName] = useState('');
    const [power, setPower] = useState('');
    const [usageHours, setUsageHours] = useState('');

    useEffect(() => {
        if (applianceToEdit) {
            setName(applianceToEdit.name);
            setPower(String(applianceToEdit.power));
            setUsageHours(String(applianceToEdit.usageHours));
        } else {
            setName('');
            setPower('');
            setUsageHours('');
        }
    }, [applianceToEdit]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const powerNum = parseFloat(power);
        const usageHoursNum = parseFloat(usageHours);

        if (name.trim() && !isNaN(powerNum) && !isNaN(usageHoursNum)) {
            const applianceData = {
                roomId: room.id,
                name: name.trim(),
                power: powerNum,
                usageHours: usageHoursNum,
            };

            if(applianceToEdit) {
                updateAppliance(applianceToEdit.id, applianceData);
            } else {
                addAppliance(applianceData);
            }
            onDone();
        }
    };

    return (
        <Card className="mt-4">
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    {applianceToEdit ? 'Editar' : 'Adicionar'} Eletrodoméstico
                    <Button variant="ghost" size="icon" onClick={onDone}><X className="h-4 w-4" /></Button>
                </CardTitle>
                <CardDescription>Para o cômodo: {room.name}</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="app-name">Nome</Label>
                        <Input id="app-name" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: TV, Geladeira" required />
                    </div>
                    <div>
                        <Label htmlFor="app-power">Potência (W)</Label>
                        <Input id="app-power" type="number" value={power} onChange={e => setPower(e.target.value)} placeholder="Ex: 150" required />
                    </div>
                    <div>
                        <Label htmlFor="app-usage">Tempo de uso (horas/dia)</Label>
                        <Input id="app-usage" type="number" value={usageHours} onChange={e => setUsageHours(e.target.value)} placeholder="Ex: 5" required />
                    </div>
                    <Button type="submit" className="w-full">{applianceToEdit ? 'Salvar Alterações' : 'Adicionar'}</Button>
                </form>
            </CardContent>
        </Card>
    );
};


export function AppliancePanel({ selectedRoomId }: AppliancePanelProps) {
  const { rooms, appliances, deleteAppliance } = useEnergy();
  const [showForm, setShowForm] = useState(false);
  const [applianceToEdit, setApplianceToEdit] = useState<Appliance | null>(null);

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  const roomAppliances = appliances.filter(a => a.roomId === selectedRoomId);

  useEffect(() => {
    // When room changes, hide form
    setShowForm(false);
    setApplianceToEdit(null);
  }, [selectedRoomId]);


  if (!selectedRoom) {
    return (
      <Card className="h-full flex items-center justify-center text-center">
        <CardContent className="p-6">
          <p className="text-muted-foreground">Selecione um cômodo na planta para ver ou adicionar eletrodomésticos.</p>
        </CardContent>
      </Card>
    );
  }

  const handleEdit = (appliance: Appliance) => {
    setApplianceToEdit(appliance);
    setShowForm(true);
  }

  const handleAddNew = () => {
    setApplianceToEdit(null);
    setShowForm(true);
  }
  
  const handleFormDone = () => {
    setShowForm(false);
    setApplianceToEdit(null);
  }


  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>{selectedRoom.name}</CardTitle>
        <CardDescription>Gerencie os eletrodomésticos deste cômodo.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        {showForm ? (
            <ApplianceForm room={selectedRoom} onDone={handleFormDone} applianceToEdit={applianceToedit} />
        ) : (
            <Button onClick={handleAddNew} className="w-full"><Plus className="mr-2 h-4 w-4" /> Adicionar Eletrodoméstico</Button>
        )}

        <div className="mt-6">
          <h3 className="font-semibold mb-2">Eletrodomésticos Cadastrados</h3>
          {roomAppliances.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Consumo</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roomAppliances.map(app => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.name}</TableCell>
                    <TableCell>{calculateApplianceConsumption(app).toFixed(2)} kWh/mês</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(app)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteAppliance(app.id)}><Trash className="h-4 w-4 text-destructive" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-sm text-muted-foreground text-center mt-4">Nenhum eletrodoméstico adicionado a este cômodo.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
