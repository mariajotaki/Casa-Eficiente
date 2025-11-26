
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

export type TariffFlag = 'verde' | 'amarela' | 'vermelha_p1' | 'vermelha_p2';

export const TARIFF_FLAG_OPTIONS: { value: TariffFlag, label: string, description: string }[] = [
  { value: 'verde', label: 'Bandeira Verde', description: 'A tarifa não sofre nenhum acréscimo.' },
  { value: 'amarela', label: 'Bandeira Amarela', description: 'Acréscimo de R$ 0,01874 por kWh consumido.' },
  { value: 'vermelha_p1', label: 'Bandeira Vermelha - Patamar 1', description: 'Acréscimo de R$ 0,03971 por kWh consumido.' },
  { value: 'vermelha_p2', label: 'Bandeira Vermelha - Patamar 2', description: 'Acréscimo de R$ 0,09492 por kWh consumido.' },
];

export const TARIFF_FLAG_COSTS: Record<TariffFlag, number> = {
  verde: 0,
  amarela: 0.01874,
  vermelha_p1: 0.03971,
  vermelha_p2: 0.09492,
};
