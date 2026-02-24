import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
    type: 'content',
    schema: () => z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.union([z.string(), z.date()]).transform((val) =>
            val instanceof Date ? val.toISOString().split('T')[0] : val
        ),
        category: z.string().optional(),
        image: z.string().optional(),
    }),
});

export const collections = { blog };
