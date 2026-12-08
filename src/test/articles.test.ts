import { describe, expect, it } from "vitest";

import { ARTICLES, filterStories } from "@/lib/articles";

describe("stories", () => {
  it("gives every story a fuller version for its article page", () => {
    for (const a of ARTICLES) {
      expect(a.sections?.length ?? 0, a.id).toBeGreaterThanOrEqual(2);
      expect(a.keyPoints?.length ?? 0, a.id).toBeGreaterThanOrEqual(3);
    }
  });

  it("filters by section and by search text", () => {
    expect(filterStories(ARTICLES, "World", "").map((a) => a.id)).toEqual(["global-cooperation"]);
    expect(filterStories(ARTICLES, "All", "usman").map((a) => a.id)).toEqual(["ai-chapter"]);
    expect(filterStories(ARTICLES, "All", "")).toHaveLength(13);
  });
});
