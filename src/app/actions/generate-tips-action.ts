"use server";

import { generateEnergySavingTips, type EnergyConsumptionInput, type EnergySavingTipsOutput } from '@/ai/flows/generate-energy-saving-tips';

export async function generateTipsAction(input: EnergyConsumptionInput): Promise<{ data?: EnergySavingTipsOutput; error?: string }> {
  try {
    const tips = await generateEnergySavingTips(input);
    return { data: tips };
  } catch (error) {
    console.error("Error generating energy saving tips:", error);
    return { error: "Não foi possível gerar as dicas de economia. Tente novamente mais tarde." };
  }
}
