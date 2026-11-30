import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const mediaPath = z.string().startsWith('/media/');

export const tracks = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/tracks' }),
  schema: z.object({
    title: z.string().min(1),
    order: z.number().int(),
    styles: z.array(z.string()).default([]),
    bpm: z.number().int().positive().optional(),
    key: z.string().optional(),
    cover: mediaPath.optional(),
    audio: mediaPath.optional(),
    sunoUrl: z.string().url().optional(),
  }),
});

export const releases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/releases' }),
  schema: z.object({
    title: z.string().min(1),
    order: z.number().int(),
    type: z.enum(['album', 'playlist']),
    meta: z.string().min(1),
    sunoUrl: z.string().url(),
    cover: mediaPath.optional(),
  }),
});

export const styles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/styles' }),
  schema: z.object({
    title: z.string().min(1),
    order: z.number().int(),
    desc: z.string().min(1),
  }),
});

export const collections = { tracks, releases, styles };
