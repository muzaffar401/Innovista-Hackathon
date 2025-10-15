'use server';

/**
 * @fileOverview A voice command processing AI agent.
 *
 * - processVoiceCommand - A function that handles the processing of voice commands.
 * - ProcessVoiceCommandInput - The input type for the processVoiceCommand function.
 * - ProcessVoiceCommandOutput - The return type for the processVoiceCommand function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessVoiceCommandInputSchema = z.object({
  command: z.string().describe('The voice command given by the user.'),
  availableFunctions: z
    .array(z.string())
    .describe('The list of available functions in the app.'),
});
export type ProcessVoiceCommandInput = z.infer<
  typeof ProcessVoiceCommandInputSchema
>;

const ProcessVoiceCommandOutputSchema = z.object({
  action: z
    .string()
    .describe(
      'The action to take based on the voice command. It could be the name of a function from the availableFunctions list.'
    ),
  parameters: z
    .record(z.any())
    .describe(
      'A map of parameters to pass to the action. The keys are the parameter names, and the values are the parameter values.'
    ),
  response: z
    .string()
    .describe(
      'A textual response to the user, confirming the action taken or providing additional information.'
    ),
});
export type ProcessVoiceCommandOutput = z.infer<
  typeof ProcessVoiceCommandOutputSchema
>;

export async function processVoiceCommand(
  input: ProcessVoiceCommandInput
): Promise<ProcessVoiceCommandOutput> {
  return processVoiceCommandFlow(input);
}

const processVoiceCommandPrompt = ai.definePrompt({
  name: 'processVoiceCommandPrompt',
  input: {schema: ProcessVoiceCommandInputSchema},
  output: {schema: ProcessVoiceCommandOutputSchema},
  prompt: `You are an AI assistant designed to process voice commands for the EyeAI app, which is designed to help blind and visually impaired users navigate the world.

You will receive a voice command and a list of available functions in the app.
Your goal is to determine the appropriate action to take based on the voice command and generate a textual response to the user.

Here are the available functions: {{{availableFunctions}}}

Voice Command: {{{command}}}

Consider whether the available functions are relevant to the voice command.
If a function is relevant, use it.
If no function is relevant, respond appropriately, and take no action.

Ensure that the parameters you pass to the action are valid and well-formatted.
If there are no parameters required to pass into a function, return an empty object for the parameters field.

Respond in a JSON format:
{
  "action": "the_name_of_the_function",
  "parameters": {
    "parameter_name": "parameter_value",
  },
  "response": "A textual response to the user"
}
`,
});

const processVoiceCommandFlow = ai.defineFlow(
  {
    name: 'processVoiceCommandFlow',
    inputSchema: ProcessVoiceCommandInputSchema,
    outputSchema: ProcessVoiceCommandOutputSchema,
  },
  async input => {
    const {output} = await processVoiceCommandPrompt(input);
    return output!;
  }
);
