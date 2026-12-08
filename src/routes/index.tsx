import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { useState, type FormEvent } from "react";

import {
  EYEBROW,
  SectionHeading,
  SiteFooter,
  SiteHeader,
  StoryCard,
  WRAP,
} from "@/components/site-chrome";
import { useStories } from "@/hooks/use-stories";
import { filterStories } from "@/lib/articles";

const FILTERS = ["All", "World", "Pakistan", "Politics", "Business", "Technology", "Science", "Sports"];

// The home route ships no og:image, so serve-time hosting can inject the project's social preview.
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { section?: string } =>
    typeof search["section"] === "string" && search["section"] ? { section: search["section"] } : {},
  head: () => ({
    meta: [
      { title: "The Daily Chronicle — Independent Journalism" },
      {
        name: "description",
        content:
          "Independent reporting on Pakistan, the world, business, technology and culture. Context that matters and stories worth your time.",
      },
      { property: "og:title", content: "The Daily Chronicle — Independent Journalism" },
      {
        property: "og:description",
        content: "Independent reporting, context that matters and stories worth your time.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { section } = Route.useSearch();
  const filter = section ?? "All";
  const { stories } = useStories();
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [note, setNote] = useState("No noise. Just the stories that matter.");

  const hero = stories.find((a) => a.featured) ?? stories[0];
  const briefs = stories.filter((a) => a !== hero).slice(0, 3);
  const found = filterStories(stories, filter, query);
  const expanded = showAll || filter !== "All" || query.trim() !== "";
  const visible = expanded ? found : found.slice(0, 6);
  const picks = stories.slice(2, 5);

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNote("Thanks! Newsletter sign-up is not connected yet.");
    event.currentTarget.reset();
  }

  return (
    <>
      <SiteHeader />
      <main className={WRAP}>
        {hero && (
          <section className="pt-10">
            <SectionHeading title="Editor's selection" aside="Top story" />
            <div className="mt-7 grid items-center gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
              <Link
                to="/article/$id"
                params={{ id: hero.id }}
                className="group block aspect-[16/10] overflow-hidden bg-muted"
                tabIndex={-1}
                aria-hidden
              >
                <img
                  src={hero.image}
                  alt=""
                  fetchPriority="high"
                  className="story-img size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>
              <div>
                <p className={`${EYEBROW} text-brand`}>{hero.category} · Featured report</p>
                <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]">
                  <Link
                    to="/article/$id"
                    params={{ id: hero.id }}
                    className="transition-colors hover:text-brand"
                  >
                    {hero.title}
                  </Link>
                </h1>
                <p className="mt-5 font-serif text-lg leading-relaxed text-muted-foreground">
                  {hero.summary}
                </p>
                <p className="mt-5 text-sm text-muted-foreground">
                  By <b className="text-foreground">{hero.author}</b> · {hero.date} · {hero.read}
                </p>
                <Link
                  to="/article/$id"
                  params={{ id: hero.id }}
                  className="mt-7 inline-flex items-center gap-2 bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-primary-foreground transition-opacity hover:opacity-85"
                >
                  Read full story <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="mt-12 border-y py-6" aria-labelledby="inside-heading">
          <h2 id="inside-heading" className={EYEBROW}>
            Inside today's edition
          </h2>
          <div className="mt-4 grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
            {briefs.map((a, i) => (
              <Link
                key={a.id}
                to="/article/$id"
                params={{ id: a.id }}
                className="group flex items-start gap-4 py-4 md:px-6 md:py-1 md:first:pl-0 md:last:pr-0"
              >
                <span className="font-display text-3xl italic leading-none text-brand">0{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <b className="block font-display text-lg leading-snug transition-colors group-hover:text-brand">
                    {a.title}
                  </b>
                  <span className="mt-1.5 block text-xs text-muted-foreground">
                    {a.category} · {a.read}
                  </span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" />
              </Link>
            ))}
          </div>
        </section>

        <section id="stories" className="scroll-mt-20 pt-14">
          <SectionHeading
            title={filter === "All" ? "Latest stories" : `${filter} news`}
            aside={`${found.length} ${found.length === 1 ? "story" : "stories"}`}
          />
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((c) => (
                <Link
                  key={c}
                  to="/"
                  search={c === "All" ? {} : { section: c }}
                  resetScroll={false}
                  replace
                  aria-current={filter === c ? "true" : undefined}
                  className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                    filter === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {c === "All" ? "All stories" : c}
                </Link>
              ))}
            </div>
            <label className="flex items-center gap-2 border-b border-foreground/40 py-2 text-muted-foreground focus-within:border-brand lg:w-64">
              <Search className="size-4 shrink-0" />
              <span className="sr-only">Search stories</span>
              <input
                id="story-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stories…"
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-hidden placeholder:text-muted-foreground"
              />
            </label>
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((a) => (
              <StoryCard key={a.id} story={a} />
            ))}
          </div>
          {found.length === 0 && (
            <p className="py-16 text-center text-muted-foreground">
              No stories found. Try another search or section.
            </p>
          )}
          {found.length > 6 && filter === "All" && query.trim() === "" && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="border border-foreground px-6 py-3 text-[13px] font-bold transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {showAll ? "Show fewer ↑" : "Show all stories ↓"}
              </button>
            </div>
          )}
        </section>

        <section className="pt-20">
          <SectionHeading title="Editor recommends" aside="Worth your time" />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((a) => (
              <StoryCard key={a.id} story={a} />
            ))}
          </div>
        </section>

        <section
          id="newsletter"
          className="mt-20 grid scroll-mt-20 items-center gap-10 bg-panel px-6 py-12 text-panel-foreground sm:px-12 sm:py-16 lg:grid-cols-2"
        >
          <div>
            <p className={`${EYEBROW} text-panel-muted`}>The daily briefing</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              A clearer view
              <br />
              <em className="text-panel-accent">starts here.</em>
            </h2>
            <p className="mt-4 text-[15px] text-panel-muted">
              A thoughtful selection of stories, delivered to your inbox.
            </p>
          </div>
          <form onSubmit={subscribe}>
            <label htmlFor="newsletter-email" className="text-sm text-panel-muted">
              Email address
            </label>
            <div className="mt-2 flex border-b border-panel-muted/60 focus-within:border-panel-foreground">
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent py-3 text-base text-panel-foreground outline-hidden placeholder:text-panel-muted/70"
              />
              <button
                type="submit"
                className="mb-2 shrink-0 bg-panel-foreground px-5 text-[13px] font-bold text-panel transition-opacity hover:opacity-85"
              >
                Subscribe →
              </button>
            </div>
            <p className="mt-3 text-sm text-panel-muted" role="status">
              {note}
            </p>
          </form>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
