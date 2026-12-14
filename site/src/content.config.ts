import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per unit in src/content/inventory/, edited through Pages CMS.
// Everything except the title is optional so a half-filled entry never breaks the build.
const inventory = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/inventory' }),
  schema: z.object({
    title: z.string(),
    category: z.string().optional(),
    status: z.enum(['Available', 'Pending', 'Sold']).default('Available'),
    condition: z.string().optional(),
    manufacturer: z.string().optional(),
    model: z.string().optional(),
    refrigerant: z.string().optional(),
    horsepower: z.string().optional(),
    capacity: z.string().optional(),
    year: z.string().optional(),
    location: z.string().optional(),
    price: z.string().optional(),
    reference: z.string().optional(),
    photos: z
      .array(
        z.object({
          image: z.string().optional(),
          alt: z.string().optional(),
        }),
      )
      .nullish()
      .transform((list) => (list ?? []).filter((p) => p.image)),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    date: z.coerce.date().optional(),
  }),
});

export const collections = { inventory };
