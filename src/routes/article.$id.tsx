import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Link2, Minus, Plus, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

import {
  EYEBROW,
  SectionHeading,
  SiteFooter,
  SiteHeader,
  StoryCard,
  WRAP,
} from "@/components/site-chrome";
import { useStories } from "@/hooks/use-stories";
import { ARTICLES, findArticle } from "@/lib/articles";

export const Route = createFileRoute("/article/$id")({
  // Stories written in Chronicle Studio exist only in the reader's browser, so a missing
  // built-in story is not a 404 here: the page looks it up again once it runs in the browser.
  loader: ({ params }) => {
    const article = findArticle(ARTICLES, params.id);
    return article
      ? { title: article.title, summary: article.summary, image: article.image }
      : null;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article | The Daily Chronicle" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.title} | The Daily Chronicle`;
    const remoteImage = loaderData.image.startsWith("https://") ? loaderData.image : null;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(remoteImage
          ? [
              { property: "og:image", content: remoteImage },
              { name: "twitter:image", content: remoteImage },
            ]
          : []),
      ],
    };
  },
  component: ArticlePage,
});

function useReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return progress;
}

function ArticlePage() {
  const { id } = Route.useParams();
  const { stories, ready } = useStories();
  const article = findArticle(stories, id);
  const progress = useReadingProgress();
  const [fontSize, setFontSize] = useState(18);
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy link", window.location.href);
    }
  }

  async function share() {
    if (article && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: article.title, url: window.location.href });
      } catch {
        // The reader closed the share sheet.
      }
    } else {
      await copyLink();
    }
  }

  if (!article) {
    return (
      <>
        <SiteHeader />
        <main className={`${WRAP} py-28 text-center`}>
          {ready ? (
            <>
              <h1 className="font-display text-5xl font-bold">Story not found</h1>
              <p className="mt-4 text-muted-foreground">
                This story may have been moved or removed.
              </p>
              <Link
                to="/"
                className="mt-8 inline-block bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-primary-foreground"
              >
                Return home
              </Link>
            </>
          ) : (
            <p className="text-muted-foreground">Loading story…</p>
          )}
        </main>
        <SiteFooter />
      </>
    );
  }

  const sections = article.sections ?? [];
  const related = [
    ...stories.filter((a) => a.id !== article.id && a.category === article.category),
    ...stories.filter((a) => a.id !== article.id && a.category !== article.category),
  ].slice(0, 3);
  const toolButton =
    "flex w-full items-center gap-2 border-b py-3 text-left text-sm transition-colors hover:text-brand";

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left bg-brand"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />
      <SiteHeader />
      <main className={WRAP}>
        <nav aria-label="Breadcrumb" className="pt-7 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">›</span>
          <Link to="/" search={{ section: article.category }} hash="stories" className="hover:text-brand">
            {article.category}
          </Link>
          <span className="mx-2">›</span>
          <span>Article</span>
        </nav>

        <article>
          <header className="mx-auto max-w-4xl pt-8 text-center">
            <p className={`${EYEBROW} text-brand`}>{article.category} · The Daily Chronicle</p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {article.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {article.summary}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 border-y py-4 text-sm text-muted-foreground">
              <span>
                By <b className="text-foreground">{article.author}</b>
              </span>
              <span aria-hidden>·</span>
              <span>{article.date}</span>
              <span aria-hidden>·</span>
              <span>{article.read}</span>
              <button
                type="button"
                onClick={share}
                className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-[13px] font-semibold text-foreground transition-colors hover:border-foreground"
              >
                <Share2 className="size-3.5" /> Share
              </button>
            </div>
          </header>

          <figure className="mx-auto mt-10 max-w-5xl">
            <div className="aspect-[16/9] overflow-hidden bg-muted">
              <img
                src={article.image}
                alt={article.title}
                fetchPriority="high"
                className="story-img size-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-muted-foreground">Editorial image</figcaption>
          </figure>

          <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            <aside className="lg:sticky lg:top-20 lg:self-start">
              {sections.length > 0 && (
                <div className="mb-8 hidden lg:block">
                  <b className={EYEBROW}>In this article</b>
                  <ol className="mt-3 space-y-2.5 border-l pl-4 text-sm text-muted-foreground">
                    {sections.map((s, i) => (
                      <li key={s.heading}>
                        <a href={`#section-${i + 1}`} className="transition-colors hover:text-brand">
                          {s.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <b className={EYEBROW}>Article tools</b>
              <div className="mt-2 border-t">
                <div className="flex items-center justify-between border-b py-2 text-sm">
                  <span>Text size</span>
                  <span className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Smaller text"
                      onClick={() => setFontSize((s) => Math.max(15, s - 1))}
                      className="inline-flex size-8 items-center justify-center border transition-colors hover:border-foreground"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Larger text"
                      onClick={() => setFontSize((s) => Math.min(24, s + 1))}
                      className="inline-flex size-8 items-center justify-center border transition-colors hover:border-foreground"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </span>
                </div>
                <button type="button" onClick={copyLink} className={toolButton}>
                  {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
                  {copied ? "Link copied" : "Copy link"}
                </button>
                <Link to="/" className={toolButton}>
                  <ArrowLeft className="size-4" /> Back to homepage
                </Link>
              </div>
            </aside>

            <div
              data-testid="story-body"
              className="font-serif leading-[1.85]"
              style={{ fontSize: `${fontSize}px` }}
            >
              {article.keyPoints && article.keyPoints.length > 0 && (
                <div className="mb-10 border-l-[3px] border-brand bg-card px-6 py-5 font-sans">
                  <b className={EYEBROW}>Key points</b>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed marker:text-brand">
                    {article.keyPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}

              {article.body.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "mb-6 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.2em] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-brand"
                      : "mb-6"
                  }
                >
                  {paragraph}
                </p>
              ))}

              {article.pullQuote && (
                <blockquote className="my-12 border-y py-8 text-center font-display text-[1.6em] font-semibold italic leading-snug">
                  “{article.pullQuote}”
                </blockquote>
              )}

              {sections.map((s, i) => (
                <section key={s.heading} id={`section-${i + 1}`} className="scroll-mt-24">
                  <h2 className="mb-4 mt-12 font-display text-[1.55em] font-bold leading-tight">
                    {s.heading}
                  </h2>
                  {s.paragraphs.map((paragraph, j) => (
                    <p key={j} className="mb-6">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              <p className="mt-14 border-t pt-6 text-center font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                The Daily Chronicle · End of article
              </p>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="pt-20">
            <SectionHeading title="Keep reading" aside="Related stories" />
            <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <StoryCard key={a.id} story={a} compact />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
