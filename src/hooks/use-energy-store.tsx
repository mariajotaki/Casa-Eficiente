"use client";

import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import type { Room, Appliance, TariffFlag } from '@/lib/types';
import { calculateTotalConsumption, calculateEstimatedCost } from '@/lib/calculations';
import { TARIFF_FLAG_COSTS } from '@/lib/types';

interface EnergyState {
  rooms: Room[];
  appliances: Appliance[];
  baseKwhPrice: number;
  tariffFlag: TariffFlag;
  addRoom: (name: string) => void;
  updateRoom: (id: string, updates: Partial<Pick<Room, 'x' | 'y' | 'width' | 'height' | 'name'>>) => void;
  deleteRoom: (id: string) => void;
  addAppliance: (appliance: Omit<Appliance, 'id'>) => void;
  updateAppliance: (id: string, updates: Partial<Appliance>) => void;
  deleteAppliance: (id: string) => void;
  setBaseKwhPrice: (price: number) => void;
  setTariffFlag: (flag: TariffFlag) => void;
  totalConsumption: number;
  effectiveKwhPrice: number;
  estimatedCost: number;
}

const EnergyContext = createContext<EnergyState | null>(null);

const useEnergyStore = (): EnergyState => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [baseKwhPrice, setBaseKwhPrice] = useState<number>(0.75);
  const [tariffFlag, setTariffFlag] = useState<TariffFlag>('verde');
  
  // Hydration safety for localStorage
  useEffect(() => {
    try {
      const savedState = localStorage.getItem('casaEficienteState');
      if (savedState) {
        const { rooms, appliances, baseKwhPrice, tariffFlag } = JSON.parse(savedState);
        setRooms(rooms || []);
        setAppliances(appliances || []);
        setBaseKwhPrice(baseKwhPrice || 0.75);
        setTariffFlag(tariffFlag || 'verde');
      }
    } catch (error) {
      console.error("Failed to load state from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
        const stateToSave = JSON.stringify({ rooms, appliances, baseKwhPrice, tariffFlag });
        localStorage.setItem('casaEficienteState', stateToSave);
    } catch(error) {
        console.error("Failed to save state to localStorage", error);
    }
  }, [rooms, appliances, baseKwhPrice, tariffFlag]);


  const addRoom = (name: string) => {
    const newRoom: Room = {
      id: crypto.randomUUID(),
      name,
      x: 50,
      y: 50,
      width: 150,
      height: 100,
    };
    setRooms(prev => [...prev, newRoom]);
  };

  const updateRoom = (id: string, updates: Partial<Pick<Room, 'x' | 'y' | 'width' | 'height' | 'name'>>) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const deleteRoom = (id: string) => {
    setRooms(prev => prev.filter(r => r.id !== id));
    setAppliances(prev => prev.filter(a => a.roomId !== id));
  };

  const addAppliance = (appliance: Omit<Appliance, 'id'>) => {
    const newAppliance: Appliance = { ...appliance, id: crypto.randomUUID() };
    setAppliances(prev => [...prev, newAppliance]);
  };

  const updateAppliance = (id: string, updates: Partial<Appliance>) => {
    setAppliances(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const deleteAppliance = (id: string) => {
    setAppliances(prev => prev.filter(a => a.id !== id));
  };
  
  const effectiveKwhPrice = useMemo(() => {
    return baseKwhPrice + TARIFF_FLAG_COSTS[tariffFlag];
  }, [baseKwhPrice, tariffFlag]);
  
  const totalConsumption = useMemo(() => calculateTotalConsumption(appliances), [appliances]);
  const estimatedCost = useMemo(() => calculateEstimatedCost(totalConsumption, effectiveKwhPrice), [totalConsumption, effectiveKwhPrice]);

  return {
    rooms,
    appliances,
    baseKwhPrice,
    tariffFlag,
    addRoom,
    updateRoom,
    deleteRoom,
    addAppliance,
    updateAppliance,
    deleteAppliance,
    setBaseKwhPrice,
    setTariffFlag,
    totalConsumption,
    effectiveKwhPrice,
    estimatedCost
  };
};

export const EnergyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const store = useEnergyStore();
  return <EnergyContext.Provider value={store}>{children}</EnergyContext.Provider>;
};

export const useEnergy = () => {
  const context = useContext(EnergyContext);
  if (context === null) {
    throw new Error('useEnergy must be used within an EnergyProvider');
  }
  return context;
};
