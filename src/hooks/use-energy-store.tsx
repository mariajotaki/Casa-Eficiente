
'use client';

import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import type { Room, Appliance, TariffFlag, UserConfig } from '@/lib/types';
import { calculateTotalConsumption, calculateEstimatedCost } from '@/lib/calculations';
import { TARIFF_FLAG_COSTS } from '@/lib/types';
import { useAuth, useCollection, useDoc, useFirestore } from '@/firebase';
import { 
  collection, 
  doc, 
  writeBatch, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  getDocs
} from 'firebase/firestore';

interface EnergyState {
  rooms: Room[];
  appliances: Appliance[];
  userConfig: UserConfig | null;
  addRoom: (name: string) => void;
  updateRoom: (id: string, updates: Partial<Pick<Room, 'x' | 'y' | 'width' | 'height' | 'name'>>) => void;
  deleteRoom: (id:string) => Promise<void>;
  addAppliance: (appliance: Omit<Appliance, 'id' | 'userId'>) => void;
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
  const { user } = useAuth();
  const firestore = useFirestore();

  const userConfigRef = useMemo(() => user && firestore ? doc(firestore, 'userConfigs', user.uid) : null, [user, firestore]);
  const { data: userConfig } = useDoc<UserConfig>(userConfigRef);

  const roomsRef = useMemo(() => user && firestore ? collection(firestore, 'rooms') : null, [user, firestore]);
  const roomsQuery = useMemo(() => roomsRef ? query(roomsRef, where('userId', '==', user?.uid)) : null, [roomsRef, user]);
  const { data: rooms } = useCollection<Room>(roomsQuery);

  const appliancesRef = useMemo(() => user && firestore ? collection(firestore, 'appliances') : null, [user, firestore]);
  const appliancesQuery = useMemo(() => appliancesRef ? query(appliancesRef, where('userId', '==', user?.uid)) : null, [appliancesRef, user]);
  const { data: appliances } = useCollection<Appliance>(appliancesQuery);

  const baseKwhPrice = userConfig?.baseKwhPrice ?? 0.75;
  const tariffFlag = userConfig?.tariffFlag ?? 'verde';

  const addRoom = async (name: string) => {
    if (!firestore || !user || !roomsRef) return;
    const newRoom: Omit<Room, 'id'> = {
      userId: user.uid,
      name,
      x: 50,
      y: 50,
      width: 150,
      height: 100,
    };
    await addDoc(roomsRef, newRoom);
  };

  const updateRoom = async (id: string, updates: Partial<Pick<Room, 'x' | 'y' | 'width' | 'height' | 'name'>>) => {
    if (!firestore) return;
    const roomDocRef = doc(firestore, 'rooms', id);
    await updateDoc(roomDocRef, updates);
  };

  const deleteRoom = async (id: string) => {
    if (!firestore) return;
    const batch = writeBatch(firestore);

    // Delete room
    const roomDocRef = doc(firestore, 'rooms', id);
    batch.delete(roomDocRef);

    // Find and delete appliances in that room
    const q = query(collection(firestore, 'appliances'), where('roomId', '==', id), where('userId', '==', user?.uid));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      batch.delete(doc.ref);
    });
    
    await batch.commit();
  };

  const addAppliance = async (appliance: Omit<Appliance, 'id' | 'userId'>) => {
    if (!firestore || !user || !appliancesRef) return;
    const newAppliance = { ...appliance, userId: user.uid };
    await addDoc(appliancesRef, newAppliance);
  };

  const updateAppliance = async (id: string, updates: Partial<Appliance>) => {
    if (!firestore) return;
    const applianceDocRef = doc(firestore, 'appliances', id);
    await updateDoc(applianceDocRef, updates);
  };

  const deleteAppliance = async (id: string) => {
    if (!firestore) return;
    const applianceDocRef = doc(firestore, 'appliances', id);
    await deleteDoc(applianceDocRef);
  };

  const setBaseKwhPrice = async (price: number) => {
    if (userConfigRef) {
      await updateDoc(userConfigRef, { baseKwhPrice: price });
    }
  };

  const setTariffFlag = async (flag: TariffFlag) => {
    if (userConfigRef) {
      await updateDoc(userConfigRef, { tariffFlag: flag });
    }
  };
  
  const effectiveKwhPrice = useMemo(() => {
    return baseKwhPrice + TARIFF_FLAG_COSTS[tariffFlag];
  }, [baseKwhPrice, tariffFlag]);
  
  const totalConsumption = useMemo(() => calculateTotalConsumption(appliances), [appliances]);
  const estimatedCost = useMemo(() => calculateEstimatedCost(totalConsumption, effectiveKwhPrice), [totalConsumption, effectiveKwhPrice]);

  return {
    rooms,
    appliances,
    userConfig,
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
