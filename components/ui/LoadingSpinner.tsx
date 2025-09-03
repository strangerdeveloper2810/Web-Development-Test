"use client";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({
  size = "md",
  className = "",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <div className="relative w-full h-full">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-pink-200 animate-spin">
          <div className="absolute top-0 left-1/2 w-1 h-1 -ml-0.5 -mt-0.5 bg-pink-500 rounded-full"></div>
        </div>

        {/* Inner rotating dots */}
        <div
          className="absolute inset-1 rounded-full border border-purple-200 animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
        >
          <div className="absolute top-0 left-1/2 w-0.5 h-0.5 -ml-0.25 -mt-0.25 bg-purple-500 rounded-full"></div>
        </div>

        {/* Center pulsing dot */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 animate-pulse"></div>
      </div>
    </div>
  );
}

export function LoadingDots({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      <div
        className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"
        style={{ animationDelay: "0ms" }}
      ></div>
      <div
        className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
        style={{ animationDelay: "150ms" }}
      ></div>
      <div
        className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"
        style={{ animationDelay: "300ms" }}
      ></div>
    </div>
  );
}

export function LoadingBar({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full h-1 bg-gray-200 rounded-full overflow-hidden ${className}`}
    >
      <div className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-shimmer bg-[length:200%_100%]"></div>
    </div>
  );
}
