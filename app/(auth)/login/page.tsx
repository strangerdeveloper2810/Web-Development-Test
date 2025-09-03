"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { LogIn, User, Lock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingButton } from "@/components/ui/LoadingButton";

const LoginPage = () => {
  const [credentials, setCredentials] = useState({
    username: "emilys",
    password: "emilyspass",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/";

  const handleInputChange =
    (field: keyof typeof credentials) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setCredentials((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
      if (error) setError(null);
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      if (response.ok) {
        toast.success("Welcome back! 🎉");
        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 400);
      } else {
        setError("Invalid credentials. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 animate-fade-in">
      <Card className="border-0 bg-gradient-to-br from-white/90 to-pink-50/50 backdrop-blur-sm shadow-xl shadow-pink-500/5">
        <CardHeader className="text-center pb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center animate-bounce-gentle">
            <LogIn className="size-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Welcome Back
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="text-sm font-medium text-gray-700"
              >
                Username
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 size-4 text-muted-foreground" />
                <Input
                  id="username"
                  value={credentials.username}
                  onChange={handleInputChange("username")}
                  className="pl-9 border-pink-200 focus:border-pink-300 focus:ring-pink-500"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  value={credentials.password}
                  onChange={handleInputChange("password")}
                  className="pl-9 border-pink-200 focus:border-pink-300 focus:ring-pink-500"
                  disabled={loading}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 animate-fade-in">
                <p className="text-red-600 text-sm font-medium">{error}</p>
              </div>
            )}

            <LoadingButton
              type="submit"
              loading={loading}
              loadingText="Signing in..."
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Sign In
            </LoadingButton>
          </form>

          <div className="text-center p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
            <p className="text-sm text-gray-600 mb-1">Demo Account</p>
            <code className="text-xs bg-white px-2 py-1 rounded border font-mono">
              emilys / emilyspass
            </code>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
