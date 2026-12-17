import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';

export const collections = {
	work: defineCollection({
		loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
		schema: z.object({
			title: z.string(),
			description: z.string(),
			/** When the project started; shown as the year on the detail page. */
			publishDate: z.coerce.date(),
			/**
			 * Position in project lists, lowest first, within the same status. Fixes the
			 * order independently of the dates; projects without it sort newest first.
			 */
			order: z.number().int().optional(),
			tags: z.array(z.string()),
			img: z.string().optional(),
			img_alt: z.string().optional(),
			/** Live site. Left out while a project has no public deployment yet. */
			url: z.string().url().optional(),
			/** `wip`: still being built, shown with a "Work in Progress" badge. */
			status: z.enum(['live', 'preview', 'wip']).optional(),
			/** Public source repository, shown as a secondary link on the detail page. */
			repo: z.string().url().optional(),
			/** Blog post about the project, shown as a link on the detail page. */
			blog: z.string().url().optional(),
			/** One-liner under the title on the detail page. */
			tagline: z.string().optional(),
			/**
			 * One or two plain sentences, shown first in the "at a glance" box: what the
			 * project is, who it is for, and what is technically notable about it.
			 */
			summary: z.string().optional(),
			/** Three short key points listed under the summary. */
			highlights: z.array(z.string()).max(4).default([]),
			/** Where it runs, e.g. "Web app · PWA". */
			platform: z.string().optional(),
			/**
			 * Libraries and services the project is built on: either a flat list or,
			 * preferably, grouped by layer (Frontend, Backend, …).
			 */
			stack: z
				.array(
					z.union([
						z.string(),
						z.object({ group: z.string(), items: z.array(z.string()).min(1) }),
					])
				)
				.default([]),
			/** Screenshots rendered as a gallery above the write-up. */
			screenshots: z
				.array(
					z.object({
						src: z.string(),
						alt: z.string(),
						caption: z.string().optional(),
						/** Phone-shaped shots get a narrower column in the gallery. */
						orientation: z.enum(['landscape', 'portrait']).default('landscape'),
					})
				)
				.default([]),
		})
	}),
	contact: defineCollection({
		loader: glob({ pattern: '**/*.md', base: './src/content/contact' }),
		schema: z.object({
			title: z.string(),
			description: z.string(),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			img: z.string(),
			img_alt: z.string().optional(),
		})
	})
};
