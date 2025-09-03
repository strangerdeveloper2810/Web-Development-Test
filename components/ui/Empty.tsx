"use client";
import { Search } from "lucide-react";
export function Empty({ title = "No results", hint }: { title?: string; hint?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
      <div className="mx-auto mb-3 grid size-10 place-items-center rounded-xl border border-white/15 bg-white/10">
        <Search className="size-5" />
      </div>
      <p className="text-white/90 font-medium">{title}</p>
      {hint && <p className="text-white/60 text-sm mt-1">{hint}</p>}
    </div>
  );
}
