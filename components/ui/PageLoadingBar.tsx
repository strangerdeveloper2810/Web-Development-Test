"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function PageLoadingBar() {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!loading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-pink-100">
      <div className="h-full bg-gradient-to-r from-pink-500 to-purple-500 animate-shimmer bg-[length:200%_100%]" />
    </div>
  );
}

export function GlobalLoadingOverlay({ loading }: { loading: boolean }) {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-white/70 backdrop-blur-sm flex items-center justify-center animate-fade-in">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto">
          <div className="relative w-full h-full">
            {/* Outer spinning ring */}
            <div className="absolute inset-0 rounded-full border-4 border-pink-200 animate-spin">
              <div className="absolute top-0 left-1/2 w-2 h-2 -ml-1 -mt-1 bg-pink-500 rounded-full"></div>
            </div>

            {/* Inner counter-spinning ring */}
            <div
              className="absolute inset-2 rounded-full border-2 border-purple-200 animate-spin"
              style={{
                animationDirection: "reverse",
                animationDuration: "1.5s",
              }}
            >
              <div className="absolute top-0 left-1/2 w-1 h-1 -ml-0.5 -mt-0.5 bg-purple-500 rounded-full"></div>
            </div>

            {/* Center pulsing dot */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 animate-pulse"></div>
          </div>
        </div>
        <p className="text-lg font-medium bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Loading amazing content...
        </p>
      </div>
    </div>
  );
}
