"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { usePosts } from "@/lib/dummyClient";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { Pager } from "@/components/Pager";
import { PostCard } from "@/components/PostCard";
import { PostCardSkeleton } from "@/components/ui/PostCardSkeleton";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const HomePage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Extract search parameters with defaults
  const searchQuery = searchParams.get("q") ?? "";
  const sortBy = searchParams.get("sortBy") ?? "id";
  const order = (searchParams.get("order") ?? "desc") as "asc" | "desc";
  const limit = Number(searchParams.get("limit") ?? "10");
  const page = Number(searchParams.get("page") ?? "1");

  const { data, isLoading, error } = usePosts({
    q: searchQuery,
    sortBy,
    order,
    limit,
    page,
  });

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1");
    router.push(`/?${params.toString()}`);
  };

  const goToPage = (targetPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(targetPage));
    router.push(`/?${params.toString()}`);
  };

  const handleFilterChange = ({
    sortBy: newSortBy,
    order: newOrder,
    limit: newLimit,
  }: {
    sortBy: string;
    order: "asc" | "desc";
    limit: number;
  }) => {
    // Push one navigation with merged params to avoid race/stale updates
    const params = new URLSearchParams(searchParams.toString());
    params.set("sortBy", newSortBy);
    params.set("order", newOrder);
    params.set("limit", String(newLimit));
    params.set("page", "1");
    router.push(`/?${params.toString()}`);
  };

  return (
    <section className="space-y-8 animate-fade-in">
      <Card className="border-0 bg-gradient-to-br from-white/90 to-pink-50/50 backdrop-blur-sm shadow-xl shadow-pink-500/5 animate-scale-in">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Discover posts
          </CardTitle>
          <CardDescription className="text-lg text-gray-600 mt-2">
            Search, filter and dive into details — sign in to comment.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            <SearchBar
              value={searchQuery}
              onChange={(value) => setParam("q", value)}
            />
          </div>
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <FilterBar
              sortBy={sortBy}
              order={order}
              limit={limit}
              onChange={handleFilterChange}
            />
          </div>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-red-200 bg-red-50/50 animate-fade-in">
          <CardContent className="py-6 text-center text-red-600 font-medium">
            ⚠️ Failed to load posts. Please try again.
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-animation">
          {Array.from({ length: 6 }).map((_, i) => (
            <PostCardSkeleton key={i} index={i} />
          ))}
        </div>
      ) : data?.posts?.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-animation">
          {data.posts.map((p: any, index: number) => (
            <div key={p.id} className="animate-fade-in-up">
              <PostCard post={p} />
            </div>
          ))}
        </div>
      ) : (
        <Card className="border-0 bg-gradient-to-br from-gray-50/90 to-pink-50/50 animate-scale-in">
          <CardContent className="py-16 text-center">
            <div className="text-6xl mb-4 animate-bounce-gentle">🔍</div>
            <p className="text-xl text-muted-foreground font-medium">
              No posts found
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Try adjusting your search criteria
            </p>
          </CardContent>
        </Card>
      )}

      {data?.total ? (
        <div className="animate-fade-in-up" style={{ animationDelay: "600ms" }}>
          <Pager
            total={data.total}
            limit={limit}
            page={page}
            onPage={goToPage}
          />
        </div>
      ) : null}
    </section>
  );
};

export default HomePage;
