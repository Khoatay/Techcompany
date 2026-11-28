import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { vi } from './i18n/vi';

const text = z.string().trim().min(1);
const card = z.object({ name: text, summary: text, order: z.number().int().positive() });
const url = z.string().trim().url().pipe(z.string().refine((value) => {
  return ['https:', 'http:'].includes(new URL(value).protocol);
}, 'Use a public HTTP(S) URL.'));
const links = {
  demoUrl: z.union([z.literal(''), url]).default(''),
  websiteUrl: z.union([z.literal(''), url]).default(''),
};
const image = z.object({
  file: text,
  alt: text,
  type: z.enum(['illustration', 'synthetic', 'redacted']),
});

const products = defineCollection({
  loader: glob({ base: './src/data/products/vi', pattern: '*.json' }),
  schema: card.extend({
    ...links,
    appUrl: z.union([z.literal(''), url]).default(''),
    status: z.enum(['internal', 'updating', 'demo', 'live']),
    image,
    problem: text.optional(),
    solution: text.optional(),
    result: text.optional(),
    demoData: z.literal('synthetic').optional(),
    /** Ảnh chụp app thật, chạy dữ liệu giả. File nằm trong src/assets/screens/<thư mục>. */
    screens: z.object({ dir: text, items: z.array(z.object({ file: text, alt: text, caption: text, phone: z.boolean().default(false) })) }).optional(),
    features: z.array(z.object({ title: text, text })).optional(),
    ibFeatures: z.array(z.object({ title: text, text })).optional(),
    guide: z.array(z.object({ title: text, steps: z.array(text).min(1) })).optional(),
    ibGuide: z.array(z.object({ title: text, steps: z.array(text).min(1) })).optional(),
    note: text.optional(),
    draft: z.boolean().default(false),
  }).superRefine((product, context) => {
    if (product.appUrl && product.status !== 'internal' && product.status !== 'live') {
      context.addIssue({ code: 'custom', path: ['appUrl'], message: 'App links require an internal or live product.' });
    }
    if (product.status === 'internal' || product.status === 'updating') {
      if (product.websiteUrl || product.demoUrl) {
        context.addIssue({ code: 'custom', message: 'This product status cannot publish website or demo links.' });
      }
      return;
    }
    if (product.status === 'live' && !product.appUrl) {
      context.addIssue({ code: 'custom', path: ['appUrl'], message: 'Live products require an app link.' });
    }
    if ((product.status === 'demo' || product.demoUrl) && (!product.demoUrl || product.demoData !== 'synthetic')) {
      context.addIssue({ code: 'custom', message: 'Product demos require a demo link and synthetic data.' });
    }
  }),
});

const ideas = defineCollection({
  loader: glob({ base: './src/data/ideas/vi', pattern: '*.json' }),
  schema: card.extend({
    icon: z.enum(['book', 'flag', 'chart', 'paper']),
    problem: text,
    audience: text,
    stage: z.enum(['survey', 'later']),
  }),
});

const demos = defineCollection({
  loader: glob({ base: './src/data/demos/vi', pattern: '*.json' }),
  schema: z.object({
    ...links,
    order: card.shape.order,
    group: z.custom<keyof typeof vi.lab.groups>((key) => typeof key === 'string' && Object.hasOwn(vi.lab.groups, key)),
    copy: z.custom<keyof typeof vi.lab.demoCards>((key) => typeof key === 'string' && Object.hasOwn(vi.lab.demoCards, key)),
  }).transform(({ copy, ...demo }) => {
    const { name, summary, detail, alt } = vi.lab.demoCards[copy];
    return { ...demo, name, summary, detail, image: { file: `${copy}.webp`, alt, type: 'illustration' as const } };
  }),
});

export const collections = { products, ideas, demos };
