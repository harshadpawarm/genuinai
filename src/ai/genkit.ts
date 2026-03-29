if (typeof window === 'undefined' && typeof globalThis !== 'undefined') {
  if (!(globalThis as any).localStorage || !(globalThis as any).localStorage.getItem) {
    (globalThis as any).localStorage = {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    };
  }
}

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.5-flash',
});
