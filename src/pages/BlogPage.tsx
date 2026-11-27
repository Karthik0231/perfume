import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/brand';
import { SEO_DEFAULTS, SITE_URL } from '@/lib/seo/siteConfig';
import { Seo } from '@/components/Seo';
import { SplitReveal } from '@/components/SplitReveal';
import { ParallaxImage } from '@/components/ParallaxImage';

const BlogPage: React.FC = () => {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(BLOG_POSTS[0].slug);

  return (
    <>
      <Seo
        title="Fragrance Stories & Tips | Kundaroma Blog"
        description="Coastal fragrance stories, scent rituals, and notes insights from Kundaroma."
        path="/blog"
        type="article"
        image={SEO_DEFAULTS.defaultOgImage}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Kundaroma Fragrance Stories & Tips',
          url: `${SITE_URL}/blog`,
        }}
      />

      <section className="min-h-screen bg-[#F6F1E7] px-6 pb-24 pt-36 text-[#050B14] dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#AD772E] dark:text-[#D9A55B]">
            Journal
          </p>
          <SplitReveal as="h1" className="font-editorial fluid-h1 mt-4">
            Fragrance Stories &amp; Tips
          </SplitReveal>

          <div className="mt-16 space-y-20">
            {BLOG_POSTS.map((post) => {
              const isOpen = expandedSlug === post.slug;
              return (
                <article
                  key={post.slug}
                  className="grid items-center gap-10 border-t border-black/10 pt-12 dark:border-white/15 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <ParallaxImage
                      src={post.image}
                      alt={post.title}
                      aspect="aspect-[16/11]"
                      className="rounded-3xl"
                    />
                  </div>
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-[#0E3A47] dark:text-[#A3C4C7]">
                      <span className="text-[#AD772E] dark:text-[#D9A55B]">{post.date}</span>
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-editorial mt-3 text-3xl sm:text-4xl">{post.title}</h2>
                    <p className="mt-4 text-base leading-relaxed opacity-80">{post.excerpt}</p>

                    {isOpen && (
                      <div className="mt-5 space-y-3 border-l border-[#AD772E]/50 pl-4 text-sm leading-relaxed opacity-90 dark:border-[#D9A55B]/40">
                        {post.content.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedSlug(isOpen ? null : post.slug)}
                      className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#AD772E] hover:opacity-75 dark:text-[#D9A55B]"
                    >
                      {isOpen ? 'Close Story' : 'Continue Reading'}{' '}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
