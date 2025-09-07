// src/ai/flows/analyze-skill-gaps.ts
'use server';
/**
 * @fileOverview Analyzes skills datasets to identify gaps within the organization.
 *
 * - analyzeSkillGaps - A function that initiates the skill gap analysis.
 * - AnalyzeSkillGapsInput - The input type for the analyzeSkillGaps function.
 * - AnalyzeSkillGapsOutput - The return type for the analyzeSkillGaps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSkillGapsInputSchema = z.object({
  skillsDataUri: z
    .string()
    .describe(
      "A CSV file containing skills data, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  jobDescription: z.string().describe('The job description to compare skills against.'),
});
export type AnalyzeSkillGapsInput = z.infer<typeof AnalyzeSkillGapsInputSchema>;

const AnalyzeSkillGapsOutputSchema = z.object({
  skillGaps: z.string().describe('A detailed analysis of skill gaps within the organization, based on the provided skills data and job description.'),
});
export type AnalyzeSkillGapsOutput = z.infer<typeof AnalyzeSkillGapsOutputSchema>;

export async function analyzeSkillGaps(input: AnalyzeSkillGapsInput): Promise<AnalyzeSkillGapsOutput> {
  return analyzeSkillGapsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSkillGapsPrompt',
  input: {schema: AnalyzeSkillGapsInputSchema},
  output: {schema: AnalyzeSkillGapsOutputSchema},
  prompt: `You are an HR analysis expert, skilled in identifying skill gaps within organizations.

You will receive a skills dataset and a job description.  You will use the skills data to understand current employee skills, and compare that with the skills needed for the job description to determine the skill gaps.

Skills Data: {{media url=skillsDataUri}}
Job Description: {{{jobDescription}}}

Provide a detailed analysis of the skill gaps.`,
});

const analyzeSkillGapsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapsFlow',
    inputSchema: AnalyzeSkillGapsInputSchema,
    outputSchema: AnalyzeSkillGapsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
