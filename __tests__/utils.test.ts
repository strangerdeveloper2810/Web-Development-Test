import { buildPostsUrl, totalPages } from "@/lib/posts";

describe("posts utils", () => {
  test("builds search url when q provided", () => {
    const url = buildPostsUrl({ q: "hello", limit: 5, page: 2 });
    expect(url).toContain("/posts/search");
    expect(url).toContain("q=hello");
    expect(url).toContain("limit=5");
    expect(url).toContain("skip=5"); // page=2 -> skip=5
  });

  test("builds list url when no q", () => {
    const url = buildPostsUrl({ sortBy: "views", order: "asc", limit: 10, page: 3 });
    expect(url).toContain("/posts?");
    expect(url).toContain("sortBy=views");
    expect(url).toContain("order=asc");
    expect(url).toContain("skip=20");
  });

  test("totalPages", () => {
    expect(totalPages(0, 10)).toBe(1);
    expect(totalPages(20, 10)).toBe(2);
    expect(totalPages(21, 10)).toBe(3);
  });
});
