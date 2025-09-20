'use server';

/**
 * @fileOverview This file defines a Genkit flow for enhancing product stories.
 *
 * - enhanceProductStory - Enhances a product story using generative AI.
 * - EnhanceProductStoryInput - The input type for the enhanceProductStory function.
 * - EnhanceProductStoryOutput - The return type for the enhanceProductStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceProductStoryInputSchema = z.object({
  productStory: z
    .string()
    .describe('A short audio story about the product. Transcribed to text.'),
});
export type EnhanceProductStoryInput = z.infer<typeof EnhanceProductStoryInputSchema>;

const EnhanceProductStoryOutputSchema = z.object({
  enhancedStory: z
    .string()
    .describe(
      'An enhanced version of the product story with added emotional depth and cultural context.'
    ),
});
export type EnhanceProductStoryOutput = z.infer<typeof EnhanceProductStoryOutputSchema>;

export async function enhanceProductStory(
  input: EnhanceProductStoryInput
): Promise<EnhanceProductStoryOutput> {
  return enhanceProductStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceProductStoryPrompt',
  input: {schema: EnhanceProductStoryInputSchema},
  output: {schema: EnhanceProductStoryOutputSchema},
  prompt: `You are a skilled storyteller specializing in crafting engaging narratives for artisan products.

  Enhance the following product story by adding emotional depth, cultural context, and sensory details to create a more compelling and personalized connection with potential customers. The goal is to highlight the unique qualities and heritage of the product.

  Product Story: {{{productStory}}}

  Enhanced Story:`,
});

const enhanceProductStoryFlow = ai.defineFlow(
  {
    name: 'enhanceProductStoryFlow',
    inputSchema: EnhanceProductStoryInputSchema,
    outputSchema: EnhanceProductStoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {enhancedStory: output!.enhancedStory};
  }
);
