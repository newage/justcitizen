import { getCollection } from 'astro:content';
import { site } from './site';

export interface TrackView {
  slug: string;
  title: string;
  cover?: string;
  audio?: string;
  sunoUrl?: string;
  meta: string;
  tags: string[];
  styles: string[];
}

const toView = ({ id, data }: { id: string; data: any }): TrackView => ({
  slug: id,
  title: data.title,
  cover: data.cover,
  audio: data.audio,
  sunoUrl: data.sunoUrl,
  meta: ['JustCitizen', data.bpm && `${data.bpm} BPM`, data.key].filter(Boolean).join(' · '),
  tags: data.styles.map((s: string) => `#${s.replace(/\s+/g, '')}`),
  styles: data.styles,
});

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function loadTracks(): Promise<TrackView[]> {
  return (await getCollection('tracks')).sort(byOrder).map(toView);
}

export async function loadFeatured(tracks: TrackView[]): Promise<TrackView> {
  const slug = site.about.featuredTrack;
  const featured = tracks.find((t) => t.slug === slug);
  if (!featured) throw new Error(`site.json: about.featuredTrack "${slug}" не знайдено серед треків`);
  return featured;
}

export async function loadReleases() {
  return (await getCollection('releases')).sort(byOrder).map(({ data }) => data);
}

export async function loadStyles() {
  return (await getCollection('styles')).sort(byOrder).map(({ data }) => data);
}
