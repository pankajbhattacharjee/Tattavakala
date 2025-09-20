'use server';

/**
 * @fileOverview Generates a marketing kit for an artisan's product, including a product description, Instagram post, and WhatsApp message.
 *
 * - createMarketingKit - A function that generates the marketing kit.
 * - CreateMarketingKitInput - The input type for the createMarketingKit function.
 * - CreateMarketingKitOutput - The return type for the createMarketingKit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateMarketingKitInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('A detailed description of the product.'),
  artisanStory: z.string().describe('The artisan\'s story about the product.'),
  targetAudience: z.string().describe('Description of the target audience for the product.'),
  productImage: z
    .string()
    .describe(
      "A photo of the product, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type CreateMarketingKitInput = z.infer<typeof CreateMarketingKitInputSchema>;

const CreateMarketingKitOutputSchema = z.object({
  productDescription: z.string().describe('A compelling product description.'),
  instagramPost: z.string().describe('An engaging Instagram post.'),
  whatsappMessage: z.string().describe('A concise WhatsApp message.'),
  posterPrompt: z.string().describe('A prompt to generate a poster image.'),
});
export type CreateMarketingKitOutput = z.infer<typeof CreateMarketingKitOutputSchema>;

export async function createMarketingKit(input: CreateMarketingKitInput): Promise<CreateMarketingKitOutput> {
  return createMarketingKitFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createMarketingKitPrompt',
  input: {schema: CreateMarketingKitInputSchema},
  output: {schema: CreateMarketingKitOutputSchema},
  prompt: `You are a marketing expert specializing in creating engaging content for artisans.

  Given the following information about a product, generate a compelling product description, an engaging Instagram post, a concise WhatsApp message, and a poster prompt.

  Product Name: {{{productName}}}
  Product Description: {{{productDescription}}}
  Artisan Story: {{{artisanStory}}}
  Target Audience: {{{targetAudience}}}
  Product Image: {{media url=productImage}}

  Product Description:
  Instagram Post:
  WhatsApp Message:
  Poster Prompt: `,
});

const createMarketingKitFlow = ai.defineFlow(
  {
    name: 'createMarketingKitFlow',
    inputSchema: CreateMarketingKitInputSchema,
    outputSchema: CreateMarketingKitOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
