import type { Appliance, Room } from './types';

// Calculates consumption for a single appliance in kWh per month
export const calculateApplianceConsumption = (appliance: Appliance): number => {
  return (appliance.power * appliance.usageHours * 30) / 1000;
};

// Calculates total consumption for a single room in kWh per month
export const calculateRoomConsumption = (roomId: string, appliances: Appliance[]): number => {
  return appliances
    .filter(app => app.roomId === roomId)
    .reduce((total, app) => total + calculateApplianceConsumption(app), 0);
};

// Calculates total consumption for the entire house in kWh per month
export const calculateTotalConsumption = (appliances: Appliance[]): number => {
  return appliances.reduce((total, app) => total + calculateApplianceConsumption(app), 0);
};

// Calculates the estimated monthly cost
export const calculateEstimatedCost = (totalConsumption: number, kwhPrice: number): number => {
  return totalConsumption * kwhPrice;
};
