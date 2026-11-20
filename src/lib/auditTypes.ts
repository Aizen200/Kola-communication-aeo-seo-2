// Shared by the audit API, the PDF builder and the WebsiteAudit section.

export type AuditCategoryId = 'crawlers' | 'schema' | 'llms';
export type AuditItem = { id: string; label: string; pass: boolean; detail: string };
export type AuditCategory = { id: AuditCategoryId; score: number; items: AuditItem[] };

// Facts read from the homepage HTML. Not scored; they give the AI analysis and the PDF context.
export type AuditSignals = {
  title: string;
  metaDescription: string;
  h1: string;
  h1Count: number;
  canonical: string;
  lang: string;
  https: boolean;
  sitemapInRobots: boolean;
  wordCount: number;
};

export type SiteResult = { url: string; score: number; categories: AuditCategory[]; signals?: AuditSignals };

// What the AI (or the rule-based fallback) says about the results. Diagnosis only, never fixes.
export type AuditAnalysis = {
  source: 'ai' | 'rules';
  summary: string;
  categories: { id: AuditCategoryId; impact: string; findings: string[] }[];
};

export const CATEGORY_TITLES: Record<AuditCategoryId, string> = {
  crawlers: 'AI crawler access',
  schema: 'Schema',
  llms: 'llms.txt',
};

export const CATEGORY_ORDER: AuditCategoryId[] = ['crawlers', 'schema', 'llms'];

export const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};
