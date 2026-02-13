import { z } from 'zod';

export const Condition = z.enum(['new','like_new','very_good','good','acceptable','for_parts']);
export type Condition = z.infer<typeof Condition>;

export const Media = z.object({
  url: z.string(),
  kind: z.enum(['image','video']),
  width: z.number().int().nonnegative(),
  height: z.number().int().nonnegative(),
  size_bytes: z.number().int().nonnegative()
});
export type Media = z.infer<typeof Media>;

export const Item = z.object({
  id: z.string(),
  owner_id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  condition: Condition.default('good'),
  category: z.string().optional(),
  tags: z.array(z.string()).default([]),
  price_cents: z.number().int(),
  cost_basis_cents: z.number().int().default(0),
  sku: z.string().optional(),
  media: z.array(Media).default([]),
  attributes: z.record(z.any()).default({}),
  status: z.enum(['draft','posted','sold','archived']).default('draft')
});
export type Item = z.infer<typeof Item>;

export const Comparable = z.object({
  title: z.string(),
  price_cents: z.number().int(),
  currency: z.string().default('USD'),
  condition: Condition.optional(),
  status: z.enum(['active','sold']),
  source: z.string(),
  url: z.string(),
  captured_at: z.string()
});
export type Comparable = z.infer<typeof Comparable>;

export const PricingRules = z.object({
  strategy: z.enum(['fixed','undercut_median','margin_protect','stale_drop']),
  undercut_pct: z.number().optional(),
  min_margin_pct: z.number().optional(),
  stale_days_threshold: z.number().optional(),
  stale_price_drop_pct: z.number().optional()
});
export type PricingRules = z.infer<typeof PricingRules>;
