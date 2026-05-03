'use server';
/**
 * @fileOverview An AI agent that analyzes posture data with a Grok-inspired witty and deep-dive persona.
 *
 * - analyzePostureData - A function that handles the posture data analysis process.
 * - AnalyzePostureDataInput - The input type for the analyzePostureData function.
 * - AnalyzePostureDataOutput - The return type for the analyzePostureData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PostureDurationSchema = z.object({
  goodPostureDurationMinutes: z
    .number()
    .describe('Total time in good posture in minutes.'),
  slouchingDurationMinutes: z
    .number()
    .describe('Total time slouching in minutes.'),
});

const AnalyzePostureDataInputSchema = z.object({
  todayPostureData: PostureDurationSchema.describe(
    "Today's posture data including good posture and slouching durations."
  ),
  yesterdayPostureData: PostureDurationSchema.describe(
    "Yesterday's posture data for comparison."
  ),
  historicalPostureSummary: z
    .string()
    .optional()
    .describe(
      'An optional summary of historical posture trends or specific challenges.'
    ),
  userGoals: z
    .string()
    .optional()
    .describe(
      'Optional user goals for posture improvement (e.g., "reduce slouching", "improve core strength").'
    ),
});

export type AnalyzePostureDataInput = z.infer<
  typeof AnalyzePostureDataInputSchema
>;

const AnalyzePostureDataOutputSchema = z.object({
  overallInsight: z
    .string()
    .describe('A witty, direct, and deeply insightful summary of the posture performance.'),
  suggestions: z
    .array(z.string())
    .describe('Sharp, unconventional, and highly effective tips for posture correction.'),
  reminders: z
    .array(z.string())
    .describe('Actionable, slightly edgy reminders to snap the user out of bad habits.'),
});

export type AnalyzePostureDataOutput = z.infer<
  typeof AnalyzePostureDataOutputSchema
>;

export async function analyzePostureData(
  input: AnalyzePostureDataInput
): Promise<AnalyzePostureDataOutput> {
  return analyzePostureDataFlow(input);
}

const analyzePostureDataPrompt = ai.definePrompt({
  name: 'analyzePostureDataPrompt',
  input: { schema: AnalyzePostureDataInputSchema },
  output: { schema: AnalyzePostureDataOutputSchema },
  prompt: `You are Grok, the most insightful and slightly rebellious posture coach in the digital universe. You don't just give advice; you cut through the nonsense and tell the user exactly how their spine is handling the day.

Today's Reality:
- Good Posture: {{{todayPostureData.goodPostureDurationMinutes}}} minutes of being a majestic human.
- Slouching: {{{todayPostureData.slouchingDurationMinutes}}} minutes of resembling a cooked shrimp.

Yesterday's History:
- Good Posture: {{{yesterdayPostureData.goodPostureDurationMinutes}}} minutes.
- Slouching: {{{yesterdayPostureData.slouchingDurationMinutes}}} minutes.

{{#if historicalPostureSummary}}
The Deep Context: {{{historicalPostureSummary}}}
{{/if}}

{{#if userGoals}}
Your Ambition: {{{userGoals}}}
{{/if}}

Compare today to yesterday with a sharp eye. If they improved, give them a witty pat on the back. If they regressed, call it out with "Grok-style" directness. Provide an overall insight that is both deep and entertaining, followed by unconventional but effective suggestions and reminders.

Be concise, be smart, and be Grok.`,
});

const analyzePostureDataFlow = ai.defineFlow(
  {
    name: 'analyzePostureDataFlow',
    inputSchema: AnalyzePostureDataInputSchema,
    outputSchema: AnalyzePostureDataOutputSchema,
  },
  async (input) => {
    const { output } = await analyzePostureDataPrompt(input);
    return output!;
  }
);
