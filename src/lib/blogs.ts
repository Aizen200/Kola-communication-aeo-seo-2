export type BlogPost = {
  slug: string;
  category: 'AEO' | 'SEO' | 'GEO' | 'Technical';
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  featured?: boolean;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-is-aeo-and-why-it-matters-in-2026',
    category: 'AEO',
    title: 'What is AEO and why it matters more than ever in 2026',
    excerpt:
      'Search is shifting from ten blue links to direct AI answers. Here is how Answer Engine Optimisation puts your brand inside ChatGPT, Perplexity, and Google AI Overviews.',
    publishedAt: 'November 18, 2026',
    readTime: '5 min read',
    author: 'Kola Editorial',
    featured: true,
    sections: [
      {
        heading: 'From clicking links to reading answers',
        paragraphs: [
          'For two decades, SEO had a simple goal: rank as high as possible in a list of links so a user would click through to your website. Today, a growing share of high-intent buyers ask their questions directly to ChatGPT, Perplexity, or Google AI Overview and get a synthesised answer immediately.',
          'SEO is about getting someone to your page. AEO is about getting your page to answer the question before someone even visits it—and earning the citation by name.',
        ],
      },
      {
        heading: 'Three habits that make content AEO-ready',
        paragraphs: [
          'First, write content that directly answers real customer questions in plain language instead of burying the point behind jargon. Second, add structured FAQ sections on every key service page.',
          'Third, implement clean JSON-LD schema markup—especially FAQPage, Organization, and Service schemas—so both search engines and AI crawlers can parse your facts unambiguously.',
        ],
      },
    ],
  },
  {
    slug: 'how-is-aeo-different-from-seo-and-geo',
    category: 'GEO',
    title: 'SEO vs AEO vs GEO: What actually changes in your content strategy?',
    excerpt:
      'Good SEO is still the foundation, but AEO and Generative Engine Optimisation reward question clarity, structured data, and genuine topical authority.',
    publishedAt: 'November 04, 2026',
    readTime: '6 min read',
    author: 'Kola Editorial',
    featured: true,
    sections: [
      {
        heading: 'Different outputs, complementary signals',
        paragraphs: [
          'Traditional SEO optimises for keywords, backlinks, and click-through rate on search engine results pages. AEO optimises for question clarity and structured answers so your brand is cited directly.',
          'GEO goes one step further: AI systems evaluate whether your website is a genuine authority on a subject across an entire cluster of pages, not just a single keyword-stuffed landing page.',
        ],
      },
      {
        heading: 'Building topical authority that AI models trust',
        paragraphs: [
          'A website with ten well-researched, interlinked articles answering specific buyer questions will be cited far more reliably than a site with one generic services page.',
          'Combine technical crawlability, clear Q&A formatting, and consistent brand entities across your site to win both traditional rankings and AI citations.',
        ],
      },
    ],
  },
  {
    slug: 'llms-txt-and-ai-crawler-access-checklist',
    category: 'Technical',
    title: 'The llms.txt & AI crawler checklist every business site needs',
    excerpt:
      'Are GPTBot, ClaudeBot, and PerplexityBot blocked in your robots.txt? Here is how to audit crawler access, schema, and llms.txt in minutes.',
    publishedAt: 'October 22, 2026',
    readTime: '4 min read',
    author: 'Kola Editorial',
    featured: true,
    sections: [
      {
        heading: 'Check your robots.txt before writing a single word',
        paragraphs: [
          'Many modern CMS templates and security plugins accidentally block GPTBot, ChatGPT-User, ClaudeBot, or PerplexityBot by default. If crawlers cannot fetch your pages, your brand cannot be cited.',
          'Make sure your core marketing pages, case studies, and documentation are accessible without heavy client-side JavaScript blocking the initial HTML response.',
        ],
      },
      {
        heading: 'Publish a clean llms.txt at your root domain',
        paragraphs: [
          'An llms.txt file at yourdomain.com/llms.txt acts like a concise, machine-readable table of contents for AI tools—summarising what your company does, who you serve, and which pages hold your authoritative information.',
        ],
      },
    ],
  },
  {
    slug: 'how-long-does-google-indexing-take',
    category: 'SEO',
    title: 'How long does it take for a new website to appear on Google?',
    excerpt:
      'Launched a new site and wondering why it is not showing up yet? Understand crawl budgets, sitemaps, and how to speed up indexing safely.',
    publishedAt: 'October 09, 2026',
    readTime: '4 min read',
    author: 'Kola Editorial',
    sections: [
      {
        heading: 'Typical indexing timelines',
        paragraphs: [
          'For a new website with a submitted XML sitemap and no indexing errors, Google typically discovers and indexes main pages within one to four weeks. Using the URL Inspection tool in Google Search Console speeds this up.',
        ],
      },
      {
        heading: 'What slows indexing down',
        paragraphs: [
          'Accidental noindex tags left over from staging, disallow rules in robots.txt, duplicate thin pages, or missing internal links are the most common culprits.',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
