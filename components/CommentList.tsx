"use client";

import { MessageCircle, User } from "lucide-react";

interface Comment {
  id: number;
  body: string;
  user?: { id: number; username?: string };
  userId?: number;
}

interface CommentListProps {
  comments: Comment[];
}

export const CommentList = ({ comments }: CommentListProps) => {
  if (!comments.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <MessageCircle className="size-12 text-muted-foreground/50 mb-3" />
        <p className="text-muted-foreground font-medium">No comments yet</p>
        <p className="text-sm text-muted-foreground/70 mt-1">Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {comments.map((comment, index) => {
        const { id, body, user, userId } = comment;
        const displayUserId = user?.id ?? userId;
        const username = user?.username;

        return (
          <li 
            key={id} 
            className="p-4 rounded-xl bg-gradient-to-br from-white/90 to-pink-50/50 border border-pink-100 animate-fade-in-up hover:shadow-md transition-all duration-200"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <p className="text-gray-700 leading-relaxed mb-3">{body}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <User className="size-3" />
              <span>
                {username ? `${username} (#${displayUserId})` : `User #${displayUserId}`}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
