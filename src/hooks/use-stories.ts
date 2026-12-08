import { useCallback, useSyncExternalStore } from "react";

import { ARTICLES, type Article } from "@/lib/articles";

// Stories written in Chronicle Studio live in this browser only, under this key.
const KEY = "chronicle-stories";
const EVENT = "chronicle-stories-change";

let cache: { raw: string | null; value: Article[] } | undefined;

function parse(raw: string | null): Article[] | null {
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return null;
    const stories: Article[] = [];
    for (const item of data as Record<string, unknown>[]) {
      if (!item || typeof item["id"] !== "string" || typeof item["title"] !== "string") continue;
      const builtIn = ARTICLES.find((a) => a.id === item["id"]);
      const rawBody = item["body"];
      const body = Array.isArray(rawBody)
        ? rawBody.map(String)
        : String(rawBody ?? "")
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean);
      stories.push({
        ...builtIn,
        ...(item as Partial<Article>),
        id: item["id"],
        title: item["title"],
        category: String(item["category"] ?? "News"),
        summary: String(item["summary"] ?? ""),
        author: String(item["author"] ?? "Chronicle Desk"),
        date: String(item["date"] ?? ""),
        read: String(item["read"] ?? ""),
        image: String(item["image"] ?? builtIn?.image ?? ""),
        body,
      });
    }
    return stories.length > 0 ? stories : null;
  } catch {
    return null;
  }
}

function getSnapshot(): Article[] {
  const raw = localStorage.getItem(KEY);
  if (!cache || cache.raw !== raw) cache = { raw, value: parse(raw) ?? ARTICLES };
  return cache.value;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

const noop = () => () => {};

/** True once the page is running in the browser (false while server-rendering). */
export function useIsClient() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export function useStories() {
  const stories = useSyncExternalStore(subscribe, getSnapshot, () => ARTICLES);
  const ready = useIsClient();

  const save = useCallback((next: Article[]) => {
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { stories, ready, save, reset };
}
