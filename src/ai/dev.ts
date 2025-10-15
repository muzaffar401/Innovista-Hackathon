import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-text-from-image.ts';
import '@/ai/flows/process-voice-command.ts';
import '@/ai/flows/answer-question-about-environment.ts';
import '@/ai/flows/desktop-assistant.ts';
