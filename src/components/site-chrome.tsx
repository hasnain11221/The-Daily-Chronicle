import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, Moon, Newspaper, Search, Sun, X } from "lucide-react";
import { useState, useSyncExternalStore, type ReactNode } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useReadingPrefs } from "@/hooks/use-reading-prefs";
import { MORE_CATEGORIES, NAV_CATEGORIES, type Article } from "@/lib/articles";

export const WRAP = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const EYEBROW = "text-[11px] font-bold uppercase tracking-[0.16em]";

const noop = () => () => {};
const today = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

function focusSearch() {
  document.getElementById("story-search")?.focus({ preventScroll: true });
}

export function SiteHeader() {
  const { dark, classic, toggleDark, toggleClassic } = useReadingPrefs();
  const [menuOpen, setMenuOpen] = useState(false);
  const date = useSyncExternalStore(noop, today, () => "");
  const navLink =
    "whitespace-nowrap text-[13px] font-semibold text-muted-foreground transition-colors hover:text-brand";
  const utilityButton =
    "items-center gap-1.5 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

  return (
    <>
      <div className="border-b text-muted-foreground">
        <div className={`${WRAP} flex h-10 items-center justify-between gap-4 text-[11px] uppercase tracking-[0.12em]`}>
          <span className="min-w-0 truncate">{date || "\u00a0"}</span>
          <span className="hidden lg:inline">Independent journalism · Informed perspectives</span>
          <div className="flex shrink-0 items-center gap-4">
            <button type="button" onClick={toggleDark} className={`${utilityButton} inline-flex`} aria-pressed={dark}>
              {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
              <span className="uppercase tracking-[0.12em]">{dark ? "Light mode" : "Dark mode"}</span>
            </button>
            <button
              type="button"
              onClick={toggleClassic}
              className={`${utilityButton} hidden sm:inline-flex`}
              aria-pressed={classic}
            >
              <Newspaper className="size-3.5" />
              <span className="uppercase tracking-[0.12em]">
                {classic ? "Web edition" : "Classic edition"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <header className={`${WRAP} grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-6 sm:py-8`}>
        <div>
          <button
            type="button"
            className="-ml-2 inline-flex size-10 items-center justify-center md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        <Link to="/" className="text-center" onClick={() => setMenuOpen(false)}>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:block">
            The world, clearly reported
          </span>
          <span className="block font-display text-[30px] font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            The Daily Chronicle<span className="text-brand">.</span>
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:block">
            Truth · Knowledge · Perspective
          </span>
        </Link>
        <div className="flex justify-end">
          <Link
            to="/"
            hash="newsletter"
            className="hidden items-center gap-1.5 bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-primary-foreground transition-opacity hover:opacity-85 md:inline-flex"
          >
            Subscribe <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </header>

      <nav
        id="site-nav"
        aria-label="Sections"
        className="sticky top-0 z-30 border-y bg-card/95 backdrop-blur-sm"
      >
        <div className={`${WRAP} hidden h-12 items-center justify-between gap-5 md:flex`}>
          <Link to="/" className={navLink}>
            Home
          </Link>
          {NAV_CATEGORIES.map((c) => (
            <Link key={c} to="/" search={{ section: c }} hash="stories" className={navLink}>
              {c}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger className={`${navLink} inline-flex items-center gap-1`}>
              More <ChevronDown className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              {MORE_CATEGORIES.map((c) => (
                <DropdownMenuItem key={c} asChild>
                  <Link to="/" search={{ section: c }} hash="stories">
                    {c}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            to="/"
            hash="stories"
            aria-label="Search stories"
            onClick={focusSearch}
            className="inline-flex size-9 items-center justify-center transition-colors hover:text-brand"
          >
            <Search className="size-[18px]" />
          </Link>
        </div>

        {menuOpen && (
          <div className={`${WRAP} grid grid-cols-2 gap-x-6 py-3 md:hidden`}>
            <Link to="/" className={`${navLink} py-2.5`} onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            {[...NAV_CATEGORIES, ...MORE_CATEGORIES].map((c) => (
              <Link
                key={c}
                to="/"
                search={{ section: c }}
                hash="stories"
                className={`${navLink} py-2.5`}
                onClick={() => setMenuOpen(false)}
              >
                {c}
              </Link>
            ))}
            <Link
              to="/"
              hash="newsletter"
              className="col-span-2 mt-3 bg-primary px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.1em] text-primary-foreground"
              onClick={() => setMenuOpen(false)}
            >
              Subscribe
            </Link>
            <button
              type="button"
              onClick={toggleClassic}
              className="col-span-2 mt-2 py-2.5 text-center text-xs font-semibold text-muted-foreground sm:hidden"
            >
              {classic ? "Switch to web edition" : "Switch to classic edition"}
            </button>
          </div>
        )}
      </nav>

      <div className="bg-panel text-panel-foreground">
        <div className={`${WRAP} flex min-h-11 items-center gap-5 py-2 text-[13px]`}>
          <b className={`${EYEBROW} shrink-0 text-panel-accent`}>● The Briefing</b>
          <span className="text-panel-muted">
            Independent reporting. Context that matters. Stories worth your time.
          </span>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  const link = "text-sm text-muted-foreground transition-colors hover:text-brand";
  return (
    <footer className="mt-20 border-t bg-footer">
      <div className={`${WRAP} grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]`}>
        <div>
          <Link to="/" className="font-display text-2xl font-bold">
            The Daily Chronicle<span className="text-brand">.</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Independent journalism. Informed perspectives. A clearer world.
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          <b className={EYEBROW}>Sections</b>
          {(["World", "Pakistan", "Business", "Politics"] as const).map((c) => (
            <Link key={c} to="/" search={{ section: c }} hash="stories" className={link}>
              {c}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          <b className={EYEBROW}>Discover</b>
          {(["Technology", "Culture", "Science"] as const).map((c) => (
            <Link key={c} to="/" search={{ section: c }} hash="stories" className={link}>
              {c}
            </Link>
          ))}
          <Link to="/" hash="newsletter" className={link}>
            Newsletter
          </Link>
        </div>
        <div className="flex flex-col gap-2.5">
          <b className={EYEBROW}>Newsroom</b>
          <Link to="/studio" className={link}>
            Chronicle Studio
          </Link>
          <p className="mt-2 text-xs font-bold uppercase leading-relaxed tracking-[0.14em]">
            A newspaper for
            <br />
            the curious.
          </p>
        </div>
      </div>
      <div className="border-t">
        <div className={`${WRAP} py-5 text-xs text-muted-foreground`}>
          © {new Date().getFullYear()} The Daily Chronicle · Truth · Knowledge · Perspective
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({ title, aside }: { title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className={EYEBROW}>{title}</h2>
      <span className="h-px flex-1 bg-border" aria-hidden />
      {aside ? (
        <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{aside}</span>
      ) : null}
    </div>
  );
}

export function StoryCard({ story, compact = false }: { story: Article; compact?: boolean }) {
  return (
    <article className="group flex min-w-0 flex-col">
      <Link
        to="/article/$id"
        params={{ id: story.id }}
        className="block aspect-[3/2] overflow-hidden bg-muted"
        tabIndex={-1}
        aria-hidden
      >
        <img
          src={story.image}
          alt=""
          loading="lazy"
          className="story-img size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </Link>
      <p className={`${EYEBROW} mt-4 text-brand`}>{story.category}</p>
      <h3 className="mt-2 font-display text-[22px] font-bold leading-snug">
        <Link
          to="/article/$id"
          params={{ id: story.id }}
          className="underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          {story.title}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{story.summary}</p>
      {!compact && (
        <>
          <p className="mt-3 text-xs text-muted-foreground">
            By {story.author} · {story.date} · {story.read}
          </p>
          <Link
            to="/article/$id"
            params={{ id: story.id }}
            className="mt-4 inline-flex items-center gap-1 self-start border-b border-foreground pb-0.5 text-[13px] font-bold transition-colors hover:border-brand hover:text-brand"
            aria-label={`Read story: ${story.title}`}
          >
            Read story <span aria-hidden>→</span>
          </Link>
        </>
      )}
    </article>
  );
}
