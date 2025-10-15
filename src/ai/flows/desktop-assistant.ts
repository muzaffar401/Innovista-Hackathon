'use server';

/**
 * @fileOverview A flow for the AI Desktop Assistant.
 *
 * - desktopAssistant - A function that processes commands for the desktop assistant.
 * - DesktopAssistantInput - The input type for the desktopAssistant function.
 * - DesktopAssistantOutput - The return type for the desktop-assistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DesktopAssistantInputSchema = z.object({
  command: z.string().describe('The voice command from the user.'),
  language: z
    .enum(['en', 'hi', 'ur'])
    .describe('The language of the command (English, Hindi, or Urdu).'),
  context: z
    .optional(z.any())
    .describe('The current context of the application (e.g., open application, focused window).'),
});
export type DesktopAssistantInput = z.infer<typeof DesktopAssistantInputSchema>;

const DesktopAssistantOutputSchema = z.object({
  action: z
    .string()
    .describe('The action to be performed (e.g., open_app, search_web, read_screen).'),
  parameters: z
    .optional(z.record(z.any()))
    .describe('The parameters for the action.'),
  spokenResponse: z
    .string()
    .describe('The response to be spoken to the user.'),
});
export type DesktopAssistantOutput = z.infer<
  typeof DesktopAssistantOutputSchema
>;

export async function desktopAssistant(
  input: DesktopAssistantInput
): Promise<DesktopAssistantOutput> {
  return desktopAssistantFlow(input);
}

const desktopAssistantFlow = ai.defineFlow(
  {
    name: 'desktopAssistantFlow',
    inputSchema: DesktopAssistantInputSchema,
    outputSchema: DesktopAssistantOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: `You are an AI desktop assistant for visually impaired users. Your task is to interpret the user's command and determine the appropriate action and response.

User Command: "${input.command}"
Language: ${input.language}
Current Context: ${JSON.stringify(input.context)}

Available Actions:
- open_app (appName: string)
- search_web (query: string, engine: "google" | "youtube")
- create_document (docType: "word" | "email", content?: string)
- manage_file (operation: "create" | "open" | "search", path?: string, name?: string)
- system_control (setting: "volume" | "wifi", value: "up" | "down" | "on" | "off")
- read_screen
- check_inbox

Based on the command, determine the action and parameters. Provide a clear, concise spoken response to confirm the action.

Example:
Command: "Google Chrome open karo"
Action: open_app
Parameters: { "appName": "Google Chrome" }
Spoken Response: "Opening Google Chrome."
`,
      model: 'googleai/gemini-2.5-flash',
      output: {
        schema: DesktopAssistantOutputSchema,
      },
    });
    return output!;
  }
);
