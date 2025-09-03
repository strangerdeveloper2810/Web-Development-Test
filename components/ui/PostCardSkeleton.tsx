"use client";

export function PostCardSkeleton({ index = 0 }: { index?: number }) {
  return (
    <div
      className="group h-full flex flex-col animate-fade-in-up border-0 bg-gradient-to-br from-white/90 to-pink-50/50 backdrop-blur-sm rounded-2xl overflow-hidden"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer bg-[length:200%_100%]" />

      {/* Header */}
      <div className="space-y-3 p-6 pb-4">
        {/* Tags skeleton */}
        <div className="flex flex-wrap gap-2">
          <div className="h-6 w-16 bg-gradient-to-r from-pink-200 to-purple-200 rounded-full animate-pulse" />
          <div
            className="h-6 w-20 bg-gradient-to-r from-pink-200 to-purple-200 rounded-full animate-pulse"
            style={{ animationDelay: "100ms" }}
          />
          <div
            className="h-6 w-14 bg-gradient-to-r from-pink-200 to-purple-200 rounded-full animate-pulse"
            style={{ animationDelay: "200ms" }}
          />
        </div>

        {/* Title skeleton */}
        <div className="space-y-2">
          <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse" />
          <div
            className="h-6 w-3/4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse"
            style={{ animationDelay: "150ms" }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 mt-auto px-6 pb-6">
        {/* Body text skeleton */}
        <div className="space-y-2">
          <div
            className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"
            style={{ animationDelay: "200ms" }}
          />
          <div
            className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"
            style={{ animationDelay: "250ms" }}
          />
          <div
            className="h-4 w-5/6 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"
            style={{ animationDelay: "300ms" }}
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-pink-100">
          {/* Stats skeleton */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 bg-gray-300 rounded animate-pulse" />
              <div
                className="h-3 w-8 bg-gray-300 rounded animate-pulse"
                style={{ animationDelay: "350ms" }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              <div
                className="w-3.5 h-3.5 bg-gray-300 rounded animate-pulse"
                style={{ animationDelay: "100ms" }}
              />
              <div
                className="h-3 w-8 bg-gray-300 rounded animate-pulse"
                style={{ animationDelay: "400ms" }}
              />
            </div>
          </div>

          {/* Button skeleton */}
          <div
            className="h-9 w-20 bg-gradient-to-r from-pink-200 to-purple-200 rounded-lg animate-pulse"
            style={{ animationDelay: "450ms" }}
          />
        </div>
      </div>
    </div>
  );
}
