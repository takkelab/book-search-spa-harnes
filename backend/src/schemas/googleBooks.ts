import { z } from "zod";

export const GoogleBooksVolumeInfoSchema = z.object({
  title: z.string().optional(),
  authors: z.array(z.string()).optional(),
  publisher: z.string().optional(),
  publishedDate: z.string().optional(),
  description: z.string().optional(),
  imageLinks: z
    .object({
      thumbnail: z.string().optional(),
    })
    .optional(),
});

export const GoogleBooksItemSchema = z.object({
  id: z.string(),
  volumeInfo: GoogleBooksVolumeInfoSchema.optional(),
});

export const GoogleBooksResponseSchema = z.object({
  totalItems: z.number().optional(),
  items: z.array(GoogleBooksItemSchema).optional(),
});

export type GoogleBooksResponse = z.infer<typeof GoogleBooksResponseSchema>;
export type GoogleBooksItem = z.infer<typeof GoogleBooksItemSchema>;
