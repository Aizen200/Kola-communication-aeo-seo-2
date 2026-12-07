import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import Arrow from '@/components/Arrow';
import { blogPosts, getBlogBySlug } from '@/lib/blogs';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: 'Article not found | Kola Communications' };
  return {
    title: `${post.title} | Kola Communications`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Motion />
      <Header />
      <main id="main" className="pt-16 sm:pt-20">
        <article className="section">
          <div className="wrap max-w-[820px]">
            <Link href="/blogs" className="btn-link text-[14px]">
              &larr; Back to all articles
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-orange px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink">
                {post.category}
              </span>
              <span className="kicker text-[11px] text-muted">{post.readTime}</span>
              <span className="kicker text-[11px] text-muted">&middot; {post.publishedAt}</span>
            </div>

            <h1 className="display mt-5 text-[36px] sm:text-[50px]">{post.title}</h1>
            <p className="mt-5 text-[19px] leading-relaxed text-ink/75">{post.excerpt}</p>

            <div className="mt-10 space-y-10 border-t border-ink/15 pt-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-[26px] font-bold leading-tight tracking-[-0.03em]">{section.heading}</h2>
                  <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink/85">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-ink bg-sand p-7 sm:flex-row sm:items-center sm:p-9">
              <div>
                <div className="kicker text-[11px] text-muted">Next step</div>
                <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em]">
                  Check if your site is ready for AI search
                </h3>
              </div>
              <Link href="/#audit" className="btn-dark shrink-0">
                Run website audit <Arrow />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
