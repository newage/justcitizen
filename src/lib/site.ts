import { z } from 'astro/zod';
import raw from '../content/site.json';

export const siteSchema = z.object({
  sunoProfileUrl: z.string().url(),
  hero: z.object({
    eyebrow: z.string(),
    lead: z.string(),
    primaryCta: z.string(),
    secondaryCta: z.string(),
  }),
  ticker: z.array(z.string()).min(1),
  about: z.object({
    heading: z.string(),
    headingAccent: z.string(),
    text: z.string(),
    featuredTrack: z.string(),
  }),
  stylesSection: z.object({ heading: z.string(), lead: z.string() }),
  releasesSection: z.object({ heading: z.string(), headingAccent: z.string() }),
  tracksSection: z.object({ heading: z.string(), headingAccent: z.string() }),
  cta: z.object({
    heading: z.string(),
    headingAccent: z.string(),
    text: z.string(),
    button: z.string(),
  }),
  footer: z.object({ text: z.string() }),
  seo: z.object({ title: z.string(), description: z.string() }),
});

export const site = siteSchema.parse(raw);
