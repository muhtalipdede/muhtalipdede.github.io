import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Denemeler",
  description: "Uzay, yaşam ve varoluş üzerine denemeler. Muhtalip Dede.",
  alternates: { canonical: "https://muhtalipdede.github.io/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div className="site-shell min-h-screen" lang="tr">
      <header className="masthead w-full">
        <div className="page-frame py-6 sm:py-8">
          <Link href="/" className="font-sans text-sm text-muted hover:text-accent">
            ← Muhtalip Dede
          </Link>
          <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl lg:text-5xl">Denemeler</h1>
          <p className="mt-2 max-w-xl text-muted">Uzay, yaşam ve varoluş üzerine.</p>
        </div>
      </header>

      <main className="page-frame py-10 sm:py-14">
        <div className="mx-auto max-w-blog">
          {posts.length === 0 ? (
            <p className="text-muted">Henüz yazı yok.</p>
          ) : (
            <ol className="divide-y divide-line border-y border-line">
              {posts.map((post) => (
                <li key={post.slug} className="py-8">
                  <p className="section-kicker">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    {" · "}
                    {post.readingMinutes} dk okuma
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-ink">
                    <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                      {post.title}
                    </Link>
                  </h2>
                  {post.summary && <p className="mt-3 text-muted">{post.summary}</p>}
                  {post.tags.length > 0 && (
                    <p className="mt-4 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span key={tag} className="chip font-sans">
                          {tag}
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>
      </main>
    </div>
  );
}
