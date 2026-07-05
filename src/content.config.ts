import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Define the events collection with a loader (required in Astro v6/v7)
const events = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    translation: z.string().optional(),
    date: z.string(),
    location: z.string(),
    category: z.string(),
    organizer: z.string().default('Polished Events'),
    price: z.string().default('Free Admission'),
    status: z.enum(['Upcoming', 'Completed']).default('Completed'),
    desc: z.string()
  }),
});

// Export collections
export const collections = { events };
