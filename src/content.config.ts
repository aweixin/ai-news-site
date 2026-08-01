import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// This shows in search results — keep under 160 chars for SEO.
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			// One article can belong to one main category (SEO topical authority).
			category: z.enum(['ai-tools', 'chatgpt', 'ai-for-business', 'ai-news', 'ai-learn']).default('ai-news'),
			// Related / supporting keywords for internal linking and meta.
			tags: z.array(z.string()).default([]),
			// Estimated reading time in minutes. If omitted, we estimate from word count.
			readingTime: z.number().optional(),
			// Canonical URL for cross-posted articles (omit if original content).
			canonical: z.string().url().optional(),
			author: z.string().default('AI News Hub'),
			heroImage: image().optional(),
			// JSON-LD Article schema author name.
			schemaAuthor: z.string().optional(),
		}),
});

export const collections = { blog };
