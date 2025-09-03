export type PostsQuery = {
  q?: string;
  sortBy?: string;
  order?: "asc" | "desc";
  limit?: number;
  page?: number;
};

export function buildPostsUrl({ q, sortBy, order, limit, page }: PostsQuery) {
  const _limit = limit ?? 10;
  const skip = ((page ?? 1) - 1) * _limit;

  if (q && q.trim().length > 0) {
    const url = new URL("https://dummyjson.com/posts/search");
    url.searchParams.set("q", q);
    url.searchParams.set("limit", String(_limit));
    url.searchParams.set("skip", String(skip));
    // Add sorting for search results too
    if (sortBy) url.searchParams.set("sortBy", sortBy);
    if (order) url.searchParams.set("order", order);
    return url.toString();
  }

  const url = new URL("https://dummyjson.com/posts");
  url.searchParams.set("limit", String(_limit));
  url.searchParams.set("skip", String(skip));
  url.searchParams.set("sortBy", sortBy || "id");
  url.searchParams.set("order", order || "desc");
  return url.toString();
}

export function totalPages(total: number, limit: number) {
  return Math.max(1, Math.ceil(total / limit));
}
