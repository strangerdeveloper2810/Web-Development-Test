"use client";
import { useQuery } from "@tanstack/react-query";
import { buildPostsUrl } from "@/lib/posts";

type PostsResponse = {
  posts: any[];
  total: number;
  skip: number;
  limit: number;
};

export function usePosts(params: {
  q?: string;
  sortBy?: string;
  order?: "asc" | "desc";
  limit?: number;
  page?: number;
}) {
  const url = buildPostsUrl(params);
  return useQuery<PostsResponse>({
    queryKey: ["posts", params],
    queryFn: async () => (await fetch(url)).json(),
  });
}

export function usePostDetail(id: number) {
  return useQuery<any>({
    queryKey: ["post", id],
    queryFn: async () =>
      (await fetch(`https://dummyjson.com/posts/${id}`)).json(),
  });
}

export function usePostComments(id: number) {
  return useQuery<any>({
    queryKey: ["comments", id],
    queryFn: async () =>
      (await fetch(`https://dummyjson.com/posts/${id}/comments`)).json(),
  });
}

export type CreatedComment = {
  id: number;
  body: string;
  postId: number;
  user?: { id: number; username?: string; fullName?: string };
  userId?: number;
};

export async function addComment({
  postId,
  body,
}: {
  postId: number;
  body: string;
}): Promise<CreatedComment> {
  const res = await fetch("/api/comments/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ postId, body }),
  });

  if (!res.ok) {
    throw new Error("Failed to add comment");
  }

  return res.json();
}
