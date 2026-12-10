import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, Calendar, Clock, Share2, ArrowRight, CheckCircle2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { BlogContentRenderer } from "@/components/blog/BlogContentRenderer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const fallbackArticle = {
  title: "The Death of Blended CAC: Why Precision XC Global Blog Wins",
  slug: "the-death-of-blended-cac",
  published_at: "2026-10-24T12:00:00Z",
  author: "XC Global Growth Architecture Pod",
  readingTime: "6 min read",
  content: `
For nearly a decade, venture-backed startups relied on blended Customer Acquisition Cost (CAC) to obscure inefficient paid media acquisition. When capital was virtually free, scale took precedence over payback periods. Today, that playbook is broken.

### 1. The Anatomy of Attribution Blindness

Blended CAC takes total marketing expenditures and divides them by total new accounts or customers. On the surface, it looks like a clean executive metric. In reality, it introduces three fatal blind spots:

1. **Organic Brand Tailwinds Mask Decaying Paid Performance:** A strong founder Twitter following or PR spike artificially lowers paid channel acquisition costs on paper.
2. **Channel Cannibalization:** Paid search campaigns for your own brand name claim credit for users who were already navigating directly to your site.
3. **Delayed Churn Visibility:** Top-line customer volume disguises cohort deterioration in months two and three.

### 2. The Shift to Channel-Level Payback Periods

Modern tech ventures require high-velocity acquisition architecture, algorithmic attribution, and structured growth engineering tied directly to enterprise valuation. 

> "If a marketing channel does not demonstrate positive net contribution margin within a verifiable 90-day window, continuing to fund it is speculative gambling, not growth marketing."

Instead of blended averages, leading growth leads monitor:
- **Fully Loaded Paid CAC:** Including media spend, creative production, and agency/operator fees.
- **First-Transaction Payback:** Exact cash recovery timeline per cohort.
- **LTV/CAC on a Gross Margin Basis:** Calculating lifetime value strictly on retained gross profit rather than top-line revenue.

### 3. How XC Global Solves This for Venture Scale-Ups

XC Global bridges marketing leaders and specialized execution talent directly into your commercial squad. Through our managed infrastructure, we:
- Implement clean server-side CAPI tracking and data warehouse piping.
- Structure weekly creative testing cadences (20+ hooks per sprint).
- Replace vague agency retainers with milestone-driven sprint objectives tracked inside **GrowthOS**.
  `,
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  let post: {
    title?: string;
    excerpt?: string | null;
    cover_image?: string | null;
    published_at?: string | null;
    author?: string | null;
  } | null = null;

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("blog_posts")
      .select("title, excerpt, cover_image, published_at, author")
      .eq("slug", slug)
      .eq("published", true)
      .single();

    if (data) post = data;
  } catch {
    // fallback
  }

  if (!post && slug === fallbackArticle.slug) {
    post = fallbackArticle;
  }

  if (!post?.title) {
    return {
      title: "Dispatch Not Found",
    };
  }

  const description =
    post.excerpt ||
    "Insights and growth engineering playbooks from XC Global Limited.";
  const ogImage = post.cover_image || "https://xcglobalhq.com/hero-bg.png";

  return {
    title: {
      absolute: `${post.title} | XC Global Blog`,
    },
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      url: `https://xcglobalhq.com/blog/${slug}`,
      title: `${post.title} | XC Global Blog`,
      description,
      publishedTime: post.published_at || undefined,
      authors: post.author ? [post.author] : ["XC Global Limited"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | XC Global Blog`,
      description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;

  let post = null;

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .single();

    if (data) {
      post = data;
    }
  } catch {
    // fallback
  }

  if (!post && slug === fallbackArticle.slug) {
    post = fallbackArticle;
  }

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="w-full pt-28 pb-20 bg-background">
        <article className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold text-text-muted hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all dispatches</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="space-y-6 pb-8 border-b border-border">
            <div className="flex flex-col gap-1.5 text-xs text-text-muted">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-badge-gold-bg text-badge-gold-text font-bold text-xs">
                  XC Global Blog
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(post.published_at)}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 6 min read
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                  XC
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-primary">
                    XC Global Editorial Team
                  </h4>
                  <p className="text-[11px] text-text-muted">
                    Reviewed by Onuwabhagbe Omodiagbe
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Article Body */}
          <div className="py-10">
            <BlogContentRenderer content={post.content} />
          </div>

          {/* Engagement Callout Box */}
          <div className="my-12 p-8 rounded-2xl bg-surface-container-low border border-border space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">
              Need Help With Growth Execution?
            </span>
            <h3 className="text-xl font-bold text-text-primary">
              Audit your customer acquisition economics with an embedded XC Global lead.
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary">
              We deploy proven growth directors and performance operators to inspect your attribution stack and eliminate waste.
            </p>
            <div className="pt-2">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary-container transition-colors shadow-sm"
              >
                <span>Request Growth Audit (Work With Us)</span>
                <ArrowRight className="w-4 h-4 text-secondary" />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}

