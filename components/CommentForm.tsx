"use client";

import { useState, type FormEvent } from "react";
import { Textarea } from "@/components/ui/textarea";
import { LoadingButton } from "@/components/ui/LoadingButton";

interface CommentFormProps {
  onSubmit: (body: string) => Promise<void>;
}

export const CommentForm = ({ onSubmit }: CommentFormProps) => {
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;

    setLoading(true);
    try {
      await onSubmit(body);
      setBody("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Textarea
        placeholder="Add a comment..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        disabled={loading}
      />
      <div className="flex justify-end">
        <LoadingButton
          loading={loading}
          loadingText="Sending..."
          disabled={!body.trim()}
        >
          Send
        </LoadingButton>
      </div>
    </form>
  );
};
