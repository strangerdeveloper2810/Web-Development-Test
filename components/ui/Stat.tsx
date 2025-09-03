"use client";
import { Eye, ThumbsUp } from "lucide-react";
export function Stat({ views = 0, likes = 0 }: { views?: number; likes?: number }) {
  return (
    <div className="text-xs text-white/70 flex items-center gap-3">
      <span className="inline-flex items-center gap-1"><Eye className="size-3.5" /> {views}</span>
      <span className="inline-flex items-center gap-1"><ThumbsUp className="size-3.5" /> {likes}</span>
    </div>
  );
}
