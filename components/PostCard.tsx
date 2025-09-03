"use client";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, ThumbsUp, Sparkles } from "lucide-react";

interface Post {
  id: number;
  title: string;
  body: string;
  tags?: string[];
  views?: number;
  reactions?: { likes?: number };
}

export const PostCard = ({ post }: { post: Post }) => {
  const { id, title, body, tags = [], views = 0, reactions } = post;
  const likes = reactions?.likes ?? 0;

  return (
    <Card className="group h-full flex flex-col animate-fade-in-up hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/10 border-0 bg-gradient-to-br from-white/90 to-pink-50/50 backdrop-blur-sm hover:pulse-glow">
      <CardHeader className="space-y-3 pb-4">
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag, index) => (
            <Badge
              key={tag}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white border-0 hover:from-pink-600 hover:to-purple-600 transition-all duration-200"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              #{tag}
            </Badge>
          ))}
        </div>
        <CardTitle className="leading-tight group-hover:text-pink-600 transition-colors duration-200 text-lg font-bold">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 mt-auto pt-0">
        <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
          {body}
        </p>
        <div className="flex items-center justify-between pt-2 border-t border-pink-100">
          <div className="text-xs text-muted-foreground flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 hover:text-pink-500 transition-colors duration-200">
              <Eye className="size-3.5" />
              <span className="font-medium">{views}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 hover:text-pink-500 transition-colors duration-200">
              <ThumbsUp className="size-3.5" />
              <span className="font-medium">{likes}</span>
            </span>
          </div>
          <Link href={`/posts/${id}`}>
            <Button
              variant="outline"
              className="group/btn border-pink-200 hover:border-pink-300 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 hover:text-white transition-all duration-300 hover:shadow-md"
            >
              <Sparkles className="size-3.5 mr-1.5 group-hover/btn:animate-bounce-gentle" />
              Read
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
