'use server';

/**
 * @fileOverview Optimizes shift schedules using GenAI to minimize absenteeism risks.
 *
 * - optimizeShiftSchedules - A function that optimizes shift schedules based on input data.
 * - OptimizeShiftSchedulesInput - The input type for the optimizeShiftSchedules function.
 * - OptimizeShiftSchedulesOutput - The return type for the optimizeShiftSchedules function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeShiftSchedulesInputSchema = z.object({
  shiftDataUri: z
    .string()
    .describe(
      "A CSV file containing shift schedule data as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  absenteeismDataUri: z
    .string()
    .optional()
    .describe(
      "A CSV file containing absenteeism data as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  preferences: z.string().optional().describe('Any specific scheduling preferences or constraints.'),
});
export type OptimizeShiftSchedulesInput = z.infer<typeof OptimizeShiftSchedulesInputSchema>;

const OptimizeShiftSchedulesOutputSchema = z.object({
  optimizedSchedule: z.string().describe('The optimized shift schedule.'),
  absenteeismRiskAssessment: z
    .string()
    .describe('An assessment of potential absenteeism risks in the optimized schedule.'),
});
export type OptimizeShiftSchedulesOutput = z.infer<typeof OptimizeShiftSchedulesOutputSchema>;

export async function optimizeShiftSchedules(
  input: OptimizeShiftSchedulesInput
): Promise<OptimizeShiftSchedulesOutput> {
  return optimizeShiftSchedulesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeShiftSchedulesPrompt',
  input: {schema: OptimizeShiftSchedulesInputSchema},
  output: {schema: OptimizeShiftSchedulesOutputSchema},
  prompt: `You are an AI-powered shift schedule optimizer. You will be provided with shift data and optionally, absenteeism data. Your goal is to generate an optimized shift schedule that minimizes absenteeism risks while adhering to any specified preferences or constraints.

Shift Data: {{media url=shiftDataUri}}

{{#if absenteeismDataUri}}
Absenteeism Data: {{media url=absenteeismDataUri}}
{{/if}}

{{#if preferences}}
Scheduling Preferences/Constraints: {{{preferences}}}
{{/if}}

Based on this information, provide an optimized shift schedule and an assessment of potential absenteeism risks.

Ensure the optimized schedule is clearly presented and easy to understand. The assessment should highlight any areas of concern and suggest mitigation strategies.

Output:
Optimized Schedule:
{{optimizedSchedule}}

Absenteeism Risk Assessment:
{{absenteeismRiskAssessment}}`,
});

const optimizeShiftSchedulesFlow = ai.defineFlow(
  {
    name: 'optimizeShiftSchedulesFlow',
    inputSchema: OptimizeShiftSchedulesInputSchema,
    outputSchema: OptimizeShiftSchedulesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
