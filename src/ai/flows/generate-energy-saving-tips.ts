'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate energy-saving tips based on household energy consumption.
 *
 * The flow takes household energy consumption data as input and provides tailored energy-saving recommendations.
 * - generateEnergySavingTips - The main function to generate energy-saving tips.
 * - EnergyConsumptionInput - The input type for the energy-saving tips generation.
 * - EnergySavingTipsOutput - The output type for the energy-saving tips generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnergyConsumptionInputSchema = z.object({
  totalConsumption: z
    .number()
    .describe('The total energy consumption of the household in kWh.'),
  roomConsumption: z.record(z.string(), z.number()).describe('Energy consumption per room (room name: kWh).'),
  applianceConsumption: z
    .record(z.string(), z.number())
    .describe('Energy consumption per appliance (appliance name: kWh).'),
  kwhPrice: z.number().describe('The price of electricity per kWh.'),
});

export type EnergyConsumptionInput = z.infer<typeof EnergyConsumptionInputSchema>;

const EnergySavingTipsOutputSchema = z.object({
  overallTips: z.array(z.string()).describe('General energy-saving tips for the household.'),
  roomSpecificTips: z.record(z.string(), z.array(z.string())).describe('Energy-saving tips specific to each room.'),
  applianceSpecificTips: z
    .record(z.string(), z.string())
    .describe('Energy-saving tips specific to each appliance, with each appliance name mapped to a single best tip.'),
  estimatedSavings: z.number().describe('The estimated cost savings from implementing the tips.'),
});

export type EnergySavingTipsOutput = z.infer<typeof EnergySavingTipsOutputSchema>;

export async function generateEnergySavingTips(
  input: EnergyConsumptionInput
): Promise<EnergySavingTipsOutput> {
  return generateEnergySavingTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'energySavingTipsPrompt',
  input: {schema: EnergyConsumptionInputSchema},
  output: {schema: EnergySavingTipsOutputSchema},
  prompt: `You are an expert energy efficiency consultant.

  Based on the following household energy consumption data, provide tailored energy-saving tips.

  Total Consumption: {{totalConsumption}} kWh
  Room Consumption: {{#each roomConsumption}}{{{@key}}}: {{this}} kWh, {{/each}}
  Appliance Consumption: {{#each applianceConsumption}}{{{@key}}}: {{this}} kWh, {{/each}}
  Electricity Price: {{kwhPrice}} per kWh

  Provide general energy-saving tips for the household, specific tips for each room, and specific tips for each appliance.

  Also, estimate the total cost savings that could be achieved by implementing these tips.
  Return the output in JSON format.
  `,
});

const generateEnergySavingTipsFlow = ai.defineFlow(
  {
    name: 'generateEnergySavingTipsFlow',
    inputSchema: EnergyConsumptionInputSchema,
    outputSchema: EnergySavingTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
