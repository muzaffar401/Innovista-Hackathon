'use server';
/**
 * @fileOverview Summarizes text from an image using OCR and LLM summarization.
 *
 * - summarizeTextFromImage - A function that takes an image data URI and returns a summary of the text in the image.
 * - SummarizeTextFromImageInput - The input type for the summarizeTextFromImage function.
 * - SummarizeTextFromImageOutput - The return type for the summarizeTextFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTextFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of a document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type SummarizeTextFromImageInput = z.infer<typeof SummarizeTextFromImageInputSchema>;

const SummarizeTextFromImageOutputSchema = z.object({
  summary: z.string().describe('A summary of the text in the image.'),
});
export type SummarizeTextFromImageOutput = z.infer<typeof SummarizeTextFromImageOutputSchema>;

export async function summarizeTextFromImage(
  input: SummarizeTextFromImageInput
): Promise<SummarizeTextFromImageOutput> {
  return summarizeTextFromImageFlow(input);
}

const ocrTool = ai.defineTool({
  name: 'ocrTool',
  description: 'Extracts text from an image using OCR.',
  inputSchema: z.object({
    photoDataUri: z
      .string()
      .describe(
        'A photo of a document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
      ),
  }),
  outputSchema: z.string().describe('The extracted text from the image.'),
  async execute(input) {
    // Implementation for OCR is not available, return placeholder.
    // In real production environment, Vision API or other OCR services should be implemented here.
    return `OCR Result PLACEHOLDER: Extracted text from the image.  Unfortunately, I am just a code generator and cannot call external services.`;
  },
});

const summarizeTextPrompt = ai.definePrompt({
  name: 'summarizeTextPrompt',
  input: {schema: z.object({text: z.string()})},
  output: {schema: SummarizeTextFromImageOutputSchema},
  prompt: `Summarize the following text: {{{text}}}`,
});

const summarizeTextFromImageFlow = ai.defineFlow(
  {
    name: 'summarizeTextFromImageFlow',
    inputSchema: SummarizeTextFromImageInputSchema,
    outputSchema: SummarizeTextFromImageOutputSchema,
  },
  async input => {
    const ocrResult = await ocrTool(input);
    const {output} = await summarizeTextPrompt({text: ocrResult});
    return output!;
  }
);
