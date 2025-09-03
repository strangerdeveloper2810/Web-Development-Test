"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { LoadingButton } from "@/components/ui/LoadingButton";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/button";

type Me = { id: number; username: string; image?: string } | null;

export const TopNav = () => {
  const [me, setMe] = useState<Me>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("/api/me");
        if (response.ok) {
          const userData = await response.json();
          setMe(userData);
        } else {
          setMe(null);
        }
      } catch {
        setMe(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  const logout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/logout", { method: "POST" });
      window.location.href = "/";
    } catch {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-pink-200/50 backdrop-blur-xl bg-white/80 shadow-sm animate-slide-in-right">
      <div className="container-app flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-bold text-xl tracking-tight bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent hover:from-pink-600 hover:to-purple-700 transition-all duration-300 animate-float"
        >
          ✨ DummyJSON Blog
        </Link>
        <nav className="flex gap-4 items-center">
          {isLoading ? (
            <div className="flex items-center gap-3 animate-fade-in">
              <LoadingSpinner size="sm" />
              <span className="text-sm text-muted-foreground">Loading...</span>
            </div>
          ) : me ? (
            <>
              <div className="hidden sm:flex items-center gap-3 text-sm text-muted-foreground bg-pink-50/50 px-3 py-1.5 rounded-full border border-pink-100 animate-scale-in">
                <Avatar name={me.username} />
                <span className="font-medium text-gray-700">
                  Hi, {me.username}!
                </span>
              </div>
              <LoadingButton
                variant="outline"
                onClick={logout}
                loading={isLoggingOut}
                loadingText="Logging out..."
                className="border-pink-200 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700 transition-all duration-200 hover:shadow-md"
              >
                Logout
              </LoadingButton>
            </>
          ) : (
            <Link href="/login">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in">
                Login
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};
