'use server';
/**
 * @fileOverview An AI agent that analyzes posture data to provide personalized suggestions and reminders.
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
    .describe('A general summary of the posture analysis and key takeaway.'),
  suggestions: z
    .array(z.string())
    .describe('Personalized tips and advice for posture improvement.'),
  reminders: z
    .array(z.string())
    .describe('Actionable reminders to help maintain good posture habits.'),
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
  prompt: `You are an AI-powered posture coach. Your goal is to analyze the user's posture data and provide personalized, actionable suggestions and reminders to help them improve their posture habits.

Today's Posture Data:
Good Posture: {{{todayPostureData.goodPostureDurationMinutes}}} minutes
Slouching: {{{todayPostureData.slouchingDurationMinutes}}} minutes

Yesterday's Posture Data:
Good Posture: {{{yesterdayPostureData.goodPostureDurationMinutes}}} minutes
Slouching: {{{yesterdayPostureData.slouchingDurationMinutes}}} minutes

{{#if historicalPostureSummary}}
Historical Posture Summary: {{{historicalPostureSummary}}}
{{/if}}

{{#if userGoals}}
User Goals: {{{userGoals}}}
{{/if}}

Based on the provided data, compare today's performance to yesterday's. Highlight areas of improvement or regression. Then, provide an overall insight, specific suggestions, and actionable reminders to help the user achieve their posture goals. Focus on practical, easy-to-implement advice.

Keep suggestions and reminders concise and impactful.`,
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
