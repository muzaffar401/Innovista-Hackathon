'use server';

/**
 * @fileOverview A flow that answers questions about the user's surroundings based on camera input.
 *
 * - answerQuestionAboutEnvironment - A function that answers a user's question about their surroundings.
 * - AnswerQuestionAboutEnvironmentInput - The input type for the answerQuestionAboutEnvironment function.
 * - AnswerQuestionAboutEnvironmentOutput - The return type for the answerQuestionAboutEnvironment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionAboutEnvironmentInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the user\'s surroundings, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  question: z.string().describe('The question the user has about their surroundings.'),
});
export type AnswerQuestionAboutEnvironmentInput = z.infer<typeof AnswerQuestionAboutEnvironmentInputSchema>;

const AnswerQuestionAboutEnvironmentOutputSchema = z.object({
  answer: z.string().describe('The answer to the user\'s question about their surroundings.'),
});
export type AnswerQuestionAboutEnvironmentOutput = z.infer<typeof AnswerQuestionAboutEnvironmentOutputSchema>;

export async function answerQuestionAboutEnvironment(
  input: AnswerQuestionAboutEnvironmentInput
): Promise<AnswerQuestionAboutEnvironmentOutput> {
  return answerQuestionAboutEnvironmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionAboutEnvironmentPrompt',
  input: {schema: AnswerQuestionAboutEnvironmentInputSchema},
  output: {schema: AnswerQuestionAboutEnvironmentOutputSchema},
  prompt: `You are an AI assistant helping a visually impaired user understand their surroundings.

  The user has provided a photo of their surroundings and a question about it.
  Answer the question based on the photo.

  Photo: {{media url=photoDataUri}}
  Question: {{{question}}}
  Answer: `,
});

const answerQuestionAboutEnvironmentFlow = ai.defineFlow(
  {
    name: 'answerQuestionAboutEnvironmentFlow',
    inputSchema: AnswerQuestionAboutEnvironmentInputSchema,
    outputSchema: AnswerQuestionAboutEnvironmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
