import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const url = `https://muhtalipdede.github.io/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url,
      publishedTime: post.date,
      locale: "tr_TR",
    },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <div className="site-shell min-h-screen" lang="tr">
      <header className="masthead w-full">
        <div className="page-frame py-6 sm:py-8">
          <p className="font-sans text-sm text-muted">
            <Link href="/" className="hover:text-accent">
              Muhtalip Dede
            </Link>
            <span className="mx-2 text-line">/</span>
            <Link href="/blog" className="hover:text-accent">
              Denemeler
            </Link>
          </p>
        </div>
      </header>

      <main className="page-frame py-10 sm:py-14">
        <article className="mx-auto max-w-blog">
          <p className="section-kicker">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {" · "}
            {post.readingMinutes} dk okuma
          </p>
          <h1 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          {post.summary && <p className="mt-4 text-lg italic text-muted">{post.summary}</p>}
          <div className="essay mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
          <p className="mt-14 border-t border-line pt-6 font-sans text-sm">
            <Link href="/blog" className="link-accent">
              ← Tüm denemeler
            </Link>
          </p>
        </article>
      </main>
    </div>
  );
}
