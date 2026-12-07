import React from 'react';
import Link from 'next/link';
import Arrow from './Arrow';
import { blogPosts } from '@/lib/blogs';

export default function BlogSection() {
  const featuredPosts = blogPosts.filter((post) => post.featured).slice(0, 3);

  return (
    <section id="blogs" className="section pb-0">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="label">Blogs</span>
            <h2 className="h-section">Insights on SEO, AEO &amp; GEO</h2>
          </div>
          <Link href="/blogs" className="btn-link py-2">
            View all articles <Arrow />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              data-reveal
              style={{ '--d': `${i * 80}ms` } as React.CSSProperties}
              className="group flex flex-col rounded-2xl border border-ink bg-paper p-6 transition-colors hover:bg-sand sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-orange px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink">
                  {post.category}
                </span>
                <span className="kicker text-[11px] text-muted">{post.readTime}</span>
              </div>

              <h3 className="mt-5 text-[22px] font-bold leading-[1.18] tracking-[-0.03em] transition-colors group-hover:text-orange">
                {post.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{post.excerpt}</p>

              <div className="mt-auto flex items-center justify-between border-t border-ink/15 pt-5 text-[13px] font-semibold">
                <span className="text-muted">{post.publishedAt}</span>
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
  );
}
