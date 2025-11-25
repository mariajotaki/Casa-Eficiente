export interface Room {
  id: string;
  userId: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Appliance {
  id: string;
  userId: string;
  roomId: string;
  name: string;
  power: number; // in Watts
  usageHours: number; // hours per day
}

export type TariffFlag = 'verde' | 'amarela' | 'vermelha';

export const TARIFF_FLAG_OPTIONS: { value: TariffFlag, label: string }[] = [
  { value: 'verde', label: 'Bandeira Verde' },
  { value: 'amarela', label: 'Bandeira Amarela' },
  { value: 'vermelha', label: 'Bandeira Vermelha' },
];

export const TARIFF_FLAG_COSTS: Record<TariffFlag, number> = {
  verde: 0,
  amarela: 0.01874,
  vermelha: 0.09492,
};

export interface UserConfig {
    baseKwhPrice: number;
    tariffFlag: TariffFlag;
}
