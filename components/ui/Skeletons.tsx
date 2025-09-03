"use client";
export function PostSkeleton() {
  return (
    <div className="gcard">
      <div className="gcard-inner space-y-3">
        <div className="skeleton h-6 w-2/3" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
      </div>
    </div>
  );
}
export function CommentSkeleton() {
  return (
    <div className="card space-y-2">
      <div className="skeleton h-4 w-1/3" />
      <div className="skeleton h-4 w-4/5" />
    </div>
  );
}
