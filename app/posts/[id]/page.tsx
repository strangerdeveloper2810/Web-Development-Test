"use client";
import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";
import {
  usePostDetail,
  usePostComments,
  addComment,
  type CreatedComment,
} from "@/lib/dummyClient";
import { useQueryClient } from "@tanstack/react-query";
import { CommentForm } from "@/components/CommentForm";
import { CommentList } from "@/components/CommentList";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export default function PostDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const queryClient = useQueryClient();
  const { data: post, isLoading, error } = usePostDetail(id);
  const {
    data: comments,
    refetch,
    isLoading: loadingComments,
  } = usePostComments(id);
  const [err, setErr] = useState<string | null>(null);

  if (isLoading)
    return (
      <div className="grid gap-3">
        <Card className="h-24 animate-pulse" />
        <Card className="h-24 animate-pulse" />
      </div>
    );
  if (error || !post) return <div className="text-red-300">Not found.</div>;

  async function onSubmit(body: string) {
    setErr(null);
    try {
      const created: CreatedComment = await addComment({ postId: id, body });
      toast.success("Comment added");
      // Optimistically update comments cache so the new comment shows immediately
      queryClient.setQueryData(["comments", id], (prev: any) => {
        const prevComments = prev?.comments ?? [];
        return {
          ...prev,
          comments: [created, ...prevComments],
          total: (prev?.total ?? 0) + 1,
        };
      });
    } catch (e) {
      setErr("Failed to add comment");
      toast.error("Failed to add comment");
    }
  }

  return (
    <article className="space-y-5">
      <Link href="/" className="text-sm opacity-70 underline">
        ← Back
      </Link>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl leading-tight">
            {post.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-muted-foreground">{post.body}</p>
          <div className="text-xs text-muted-foreground">
            Views: {post.views ?? 0} · Likes: {post.reactions?.likes ?? 0}
          </div>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Comments</h2>
        <CommentForm onSubmit={onSubmit} />
        {err && <div className="text-sm text-red-300">{err}</div>}
        {loadingComments ? (
          <div className="grid gap-2">
            <Card className="h-24 animate-pulse" />
            <Card className="h-24 animate-pulse" />
          </div>
        ) : (
          <CommentList comments={comments?.comments ?? []} />
        )}
      </section>
    </article>
  );
}
