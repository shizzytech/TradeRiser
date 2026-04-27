'use server';
/**
 * @fileOverview This file implements a Genkit flow for AI-powered payment proof verification.
 * It takes a payment receipt image and expected transaction details as input,
 * and uses a multimodal AI model to extract and verify the details,
 * returning a verification status and any detected anomalies.
 *
 * - verifyPaymentProof - A function that initiates the AI payment proof verification process.
 * - AiPaymentProofVerificationInput - The input type for the verifyPaymentProof function.
 * - AiPaymentProofVerificationOutput - The return type for the verifyPaymentProof function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPaymentProofVerificationInputSchema = z.object({
  receiptImage: z
    .string()
    .describe(
      "A screenshot of the NGN payment receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  expectedAmountNgn: z
    .number()
    .describe('The expected amount in Nigerian Naira (NGN) that should have been paid.'),
  expectedSenderName: z
    .string()
    .describe('The expected name of the sender from whom the payment originated.'),
  expectedReference: z
    .string()
    .nullable()
    .optional()
    .describe('An optional expected reference or transaction ID for the payment.'),
});
export type AiPaymentProofVerificationInput = z.infer<
  typeof AiPaymentProofVerificationInputSchema
>;

const AiPaymentProofVerificationOutputSchema = z.object({
  extractedAmountNgn: z
    .number()
    .describe('The amount in NGN extracted from the payment receipt.'),
  extractedSenderName: z
    .string()
    .describe('The sender name extracted from the payment receipt.'),
  extractedReference: z
    .string()
    .nullable()
    .describe('The reference or transaction ID extracted from the payment receipt, if found.'),
  verificationStatus: z
    .enum(['VERIFIED', 'FLAGGED', 'UNVERIFIED'])
    .describe(
      'The overall verification status of the payment proof. VERIFIED if all details match, FLAGGED if discrepancies are found, UNVERIFIED if unable to extract sufficient information.'
    ),
  anomalies: z
    .array(z.string())
    .describe(
      'A list of detected discrepancies or anomalies between extracted and expected details.'
    ),
  confidenceScore: z
    .number()
    .describe('A score (0-1) indicating the AI\'s confidence in its extraction and verification.'),
  reason: z
    .string()
    .describe(
      'A human-readable explanation for the verification status and any identified issues.'
    ),
});
export type AiPaymentProofVerificationOutput = z.infer<
  typeof AiPaymentProofVerificationOutputSchema
>;

export async function verifyPaymentProof(
  input: AiPaymentProofVerificationInput
): Promise<AiPaymentProofVerificationOutput> {
  return aiPaymentProofVerificationFlow(input);
}

const paymentVerificationPrompt = ai.definePrompt({
  name: 'aiPaymentProofVerificationPrompt',
  input: {schema: AiPaymentProofVerificationInputSchema},
  output: {schema: AiPaymentProofVerificationOutputSchema},
  prompt: `You are an expert financial assistant tasked with verifying NGN payment receipts. Your goal is to accurately extract payment details from the provided receipt image and compare them against expected transaction information.

Analyze the provided payment receipt image carefully. Identify the paid amount, the sender's name, and any transaction reference or ID. Then, compare these extracted details with the expected values provided.

Based on your analysis and comparison, determine the 'verificationStatus'.
- Set to 'VERIFIED' if all extracted details match the expected details closely.
- Set to 'FLAGGED' if there are clear discrepancies between extracted and expected details, or if critical information is missing but the image seems legitimate.
- Set to 'UNVERIFIED' if you cannot confidently extract enough information or if the image appears invalid or tampered with.

Also, list any 'anomalies' (discrepancies or missing information) found during the verification process. Provide a 'confidenceScore' (from 0 to 1) reflecting your certainty in the extraction and verification. Finally, give a clear 'reason' for your decision.

Expected Amount (NGN): {{{expectedAmountNgn}}}
Expected Sender Name: {{{expectedSenderName}}}
Expected Reference: {{{expectedReference}}}

Receipt Image: {{media url=receiptImage}}`,
});

const aiPaymentProofVerificationFlow = ai.defineFlow(
  {
    name: 'aiPaymentProofVerificationFlow',
    inputSchema: AiPaymentProofVerificationInputSchema,
    outputSchema: AiPaymentProofVerificationOutputSchema,
  },
  async input => {
    const {output} = await paymentVerificationPrompt({
      receiptImage: input.receiptImage,
      expectedAmountNgn: input.expectedAmountNgn,
      expectedSenderName: input.expectedSenderName,
      expectedReference: input.expectedReference,
    });
    return output!;
  }
);
