'use client';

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
  deleteRoom: (id:string) => void;
  addAppliance: (appliance: Omit<Appliance, 'id' | 'userId'>) => void;
  updateAppliance: (id: string, updates: Partial<Appliance>) => void;
  deleteAppliance: (id: string) => void;
  setBaseKwhPrice: (price: number) => void;
  setTariffFlag: (flag: TariffFlag) => void;
  totalConsumption: number;
  effectiveKwhPrice: number;
  estimatedCost: number;
  tariffCost: number;
}

const EnergyContext = createContext<EnergyState | null>(null);

// This is a simplified unique ID generator.
// For a real app, consider a more robust solution like UUID.
const generateId = () => `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;


const useEnergyStore = (): EnergyState => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [baseKwhPrice, setBaseKwhPrice] = useState<number>(0.75);
  const [tariffFlag, setTariffFlag] = useState<TariffFlag>('verde');
  
  // Load from localStorage on initial render
  useEffect(() => {
    try {
      const savedRooms = localStorage.getItem('energy-rooms');
      const savedAppliances = localStorage.getItem('energy-appliances');
      const savedConfig = localStorage.getItem('energy-config');

      if (savedRooms) setRooms(JSON.parse(savedRooms));
      if (savedAppliances) setAppliances(JSON.parse(savedAppliances));
      if (savedConfig) {
          const config = JSON.parse(savedConfig);
          // Correctly handle loading saved price, even if it is 0
          if (typeof config.baseKwhPrice === 'number') {
            setBaseKwhPrice(config.baseKwhPrice);
          } else {
            setBaseKwhPrice(0.75); // Fallback if property doesn't exist
          }

          const flag = config.tariffFlag;
          // Ensure that the tariff flag exists in our options before setting
          if (flag && Object.keys(TARIFF_FLAG_COSTS).includes(flag)) {
            setTariffFlag(flag as TariffFlag);
          } else {
            setTariffFlag('verde');
          }
      }
    } catch (error) {
        console.error("Failed to load state from localStorage", error);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('energy-rooms', JSON.stringify(rooms));
    } catch (error) {
      console.error("Failed to save rooms to localStorage", error);
    }
  }, [rooms]);

  useEffect(() => {
    try {
        localStorage.setItem('energy-appliances', JSON.stringify(appliances));
    } catch (error) {
        console.error("Failed to save appliances to localStorage", error);
    }
  }, [appliances]);

   useEffect(() => {
    try {
        const config = { baseKwhPrice, tariffFlag };
        localStorage.setItem('energy-config', JSON.stringify(config));
    } catch (error) {
        console.error("Failed to save config to localStorage", error);
    }
  }, [baseKwhPrice, tariffFlag]);


  const addRoom = (name: string) => {
    const newRoom: Room = {
      id: generateId(),
      userId: 'local_user', // Placeholder for local usage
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
    // Also delete appliances in that room
    setAppliances(prev => prev.filter(a => a.roomId !== id));
  };

  const addAppliance = (appliance: Omit<Appliance, 'id' | 'userId'>) => {
    const newAppliance: Appliance = { 
        ...appliance, 
        id: generateId(), 
        userId: 'local_user' // Placeholder
    };
    setAppliances(prev => [...prev, newAppliance]);
  };

  const updateAppliance = (id: string, updates: Partial<Appliance>) => {
    setAppliances(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const deleteAppliance = (id: string) => {
    setAppliances(prev => prev.filter(a => a.id !== id));
  };

  const handleSetTariffFlag = (flag: TariffFlag) => {
      setTariffFlag(flag);
  }
  
  const tariffCost = useMemo(() => TARIFF_FLAG_COSTS[tariffFlag] || 0, [tariffFlag]);

  const effectiveKwhPrice = useMemo(() => {
    const price = Number(baseKwhPrice);
    return (isNaN(price) ? 0 : price) + tariffCost;
  }, [baseKwhPrice, tariffCost]);
  
  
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
    setTariffFlag: handleSetTariffFlag,
    totalConsumption,
    effectiveKwhPrice,
    estimatedCost,
    tariffCost,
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
