import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { EYEBROW, SiteFooter, SiteHeader, WRAP } from "@/components/site-chrome";
import { useStories } from "@/hooks/use-stories";
import { FALLBACK_IMAGE, MORE_CATEGORIES, NAV_CATEGORIES, type Article } from "@/lib/articles";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Chronicle Studio | The Daily Chronicle" },
      { name: "description", content: "Write and manage demo stories for The Daily Chronicle." },
      { property: "og:title", content: "Chronicle Studio | The Daily Chronicle" },
      { property: "og:description", content: "Write and manage demo stories for The Daily Chronicle." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Studio,
});

const SECTIONS = [...NAV_CATEGORIES, ...MORE_CATEGORIES].filter((c) => c !== "Entertainment");

function Studio() {
  const { stories, save, reset } = useStories();
  const [status, setStatus] = useState("");

  const field =
    "mt-1.5 w-full border bg-background px-3 py-2.5 text-sm outline-hidden focus:border-foreground";
  const label = "mt-5 block text-xs font-bold uppercase tracking-[0.1em]";
  const button =
    "bg-primary px-5 py-3 text-[13px] font-bold text-primary-foreground transition-opacity hover:opacity-85";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const title = text("title");
    const body = text("body")
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    const words = body.join(" ").split(/\s+/).filter(Boolean).length;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const story: Article = {
      id: `${slug || "story"}-${Date.now().toString(36)}`,
      title,
      category: text("category"),
      author: text("author"),
      summary: text("summary"),
      image: text("image") || FALLBACK_IMAGE,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      read: `${Math.max(1, Math.round(words / 200))} min read`,
      body,
    };
    save([story, ...stories]);
    setStatus(`Saved “${title}” in this browser.`);
    form.reset();
  }

  function exportStories() {
    const blob = new Blob([JSON.stringify(stories, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chronicle-stories.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <SiteHeader />
      <main className={`${WRAP} max-w-[980px] pt-12`}>
        <p className={`${EYEBROW} text-brand`}>Editorial management · Local demo</p>
        <h1 className="mt-3 font-display text-5xl font-bold">Chronicle Studio</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Manage demo articles in this browser. Stories saved here are not published and do not
          appear on other devices.
        </p>

        <section className="mt-10 border bg-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Write a story</h2>
          <form onSubmit={submit}>
            <label className={label} htmlFor="title">
              Headline
            </label>
            <input id="title" name="title" required maxLength={180} placeholder="Enter article headline" className={field} />
            <div className="grid gap-x-5 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="category">
                  Section
                </label>
                <select id="category" name="category" defaultValue="World" className={field}>
                  {SECTIONS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label} htmlFor="author">
                  Byline
                </label>
                <input id="author" name="author" required placeholder="Reporter name" className={field} />
              </div>
            </div>
            <label className={label} htmlFor="summary">
              Short summary
            </label>
            <input id="summary" name="summary" required maxLength={300} placeholder="Summary shown on homepage" className={field} />
            <label className={label} htmlFor="image">
              Image URL (optional)
            </label>
            <input id="image" name="image" type="url" placeholder="https://…" className={field} />
            <label className={label} htmlFor="body">
              Article body (paragraphs separated by blank lines)
            </label>
            <textarea id="body" name="body" required placeholder="Write your story…" className={`${field} min-h-44`} />
            <button type="submit" className={`${button} mt-6`}>
              Save story locally
            </button>
          </form>
        </section>

        <section className="mt-8 border bg-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Stories in this browser</h2>
          <p className="mt-2 min-h-5 text-sm text-muted-foreground" role="status">
            {status || `${stories.length} stories`}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase tracking-[0.1em] text-muted-foreground">
                  <th className="py-3 pr-4 font-bold">Headline</th>
                  <th className="py-3 pr-4 font-bold">Section</th>
                  <th className="py-3 font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {stories.map((a) => (
                  <tr key={a.id} className="border-b">
                    <td className="py-3 pr-4">
                      <Link to="/article/$id" params={{ id: a.id }} className="hover:text-brand">
                        {a.title}
                      </Link>
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">{a.category}</td>
                    <td className="py-3">
                      <button
                        type="button"
                        className="font-semibold text-brand underline-offset-4 hover:underline"
                        aria-label={`Delete ${a.title}`}
                        onClick={() => {
                          save(stories.filter((s) => s.id !== a.id));
                          setStatus(`Deleted “${a.title}”.`);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className={button} onClick={exportStories}>
              Export stories JSON
            </button>
            <button
              type="button"
              className="border border-foreground px-5 py-3 text-[13px] font-bold transition-colors hover:bg-primary hover:text-primary-foreground"
              onClick={() => {
                reset();
                setStatus("Demo stories restored.");
              }}
            >
              Reset demo stories
            </button>
          </div>
        </section>

        <p className="mt-8 border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
          <b className="text-foreground">Production note:</b> this is a front-end demonstration. Real
          newsroom publishing needs secure sign-in for editors, a database, image storage, moderation
          and backups.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
