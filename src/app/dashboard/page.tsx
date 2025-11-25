"use client";

import React, { useState } from 'react';
import { HousePlan } from './components/house-plan';
import { AppliancePanel } from './components/appliance-panel';
import { DashboardHeader } from './components/dashboard-header';
import { Button } from '@/components/ui/button';
import { useEnergy } from '@/hooks/use-energy-store';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function DashboardPage() {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const { addRoom, rooms } = useEnergy();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRoomName, setNewRoomName] = useState("");

  const handleAddRoom = () => {
    if (newRoomName.trim()) {
      addRoom(newRoomName.trim());
      setNewRoomName("");
      setIsModalOpen(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <DashboardHeader />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-hidden">
        <div className="lg:col-span-8 xl:col-span-9 h-full flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold font-headline">Planta da Casa</h2>
            <Button onClick={() => setIsModalOpen(true)}><Plus className="mr-2 h-4 w-4" /> Adicionar Cômodo</Button>
          </div>
          <div className="flex-1 rounded-lg border-2 border-dashed bg-secondary overflow-auto p-4">
            <HousePlan rooms={rooms} selectedRoomId={selectedRoomId} setSelectedRoomId={setSelectedRoomId} />
          </div>
        </div>
        <div className="lg:col-span-4 xl:col-span-3 h-full overflow-y-auto">
          <AppliancePanel selectedRoomId={selectedRoomId} />
        </div>
      </div>
      
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Novo Cômodo</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Input 
              placeholder="Nome do cômodo (ex: Sala de Estar)"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddRoom()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleAddRoom}>Adicionar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
