import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import Arrow from '@/components/Arrow';
import { blogPosts } from '@/lib/blogs';

export const metadata: Metadata = {
  title: 'Blogs | SEO, AEO & GEO Insights | Kola Communications',
  description:
    'Practical guides on Answer Engine Optimisation (AEO), Generative Engine Optimisation (GEO), technical SEO, schema markup, and llms.txt.',
};

export default function BlogsPage() {
  return (
    <>
      <Motion />
      <Header />
      <main id="main" className="pt-28 sm:pt-32">
        <section className="section">
          <div className="wrap">
            <div className="max-w-[780px]">
              <span className="label">Blogs</span>
              <h1 className="display text-[40px] sm:text-[56px]">
                Playbooks for Google and <span className="mark">AI search.</span>
              </h1>
              <p className="mt-5 text-[18px] leading-relaxed text-ink/75">
                Field notes on how businesses get ranked on Google and cited directly by ChatGPT, Perplexity, and Google AI Overviews.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {blogPosts.map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  data-reveal
                  style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
                  className="group flex flex-col rounded-2xl border border-ink bg-paper p-7 transition-colors hover:bg-sand sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-orange px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink">
                      {post.category}
                    </span>
                    <span className="kicker text-[11px] text-muted">{post.readTime}</span>
                  </div>

                  <h2 className="mt-5 text-[26px] font-bold leading-[1.14] tracking-[-0.03em] transition-colors group-hover:text-orange">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{post.excerpt}</p>

                  <div className="mt-auto flex items-center justify-between border-t border-ink/15 pt-6 text-[13px] font-semibold">
                    <span className="text-muted">
                      {post.publishedAt} &middot; {post.author}
                    </span>
                    <span className="inline-flex items-center gap-2 text-ink transition-colors group-hover:text-orange">
                      Read article
                      <Arrow size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section dot-grid bg-ink text-paper">
          <div className="wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[640px]">
              <span className="label text-paper/60">Free website audit</span>
              <h2 className="h-section">Want to see how AI tools read your site?</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-paper/75">
                Run an instant check on your AI crawler access, structured schema, and llms.txt.
              </p>
            </div>
            <Link href="/#audit" className="btn-orange shrink-0">
              Run website audit <Arrow />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
