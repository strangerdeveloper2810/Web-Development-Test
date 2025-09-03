import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ReactQueryProvider } from "@/components/ReactQueryProvider";
import { TopNav } from "@/components/TopNav";
import { PageLoadingBar } from "@/components/ui/PageLoadingBar";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "DummyJSON Blog",
  description: "Auth + Posts + Comments + Search/Filter/Pagination",
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <PageLoadingBar />
        <ReactQueryProvider>
          <TopNav />
          <main className="container-app py-8 pb-16 min-h-screen">
            <div className="animate-fade-in">{children}</div>
          </main>
          <Toaster
            richColors
            position="top-right"
            toastOptions={{
              style: {
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(236, 72, 153, 0.2)",
              },
            }}
          />
        </ReactQueryProvider>
      </body>
    </html>
  );
};

export default RootLayout;
