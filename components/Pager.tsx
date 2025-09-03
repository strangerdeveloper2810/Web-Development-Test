"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PagerProps {
  total: number;
  limit: number;
  page: number;
  onPage: (page: number) => void;
}

export const Pager = ({ total, limit, page, onPage }: PagerProps) => {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const isFirstPage = page <= 1;
  const isLastPage = page >= totalPages;

  return (
    <div className="flex items-center gap-3 justify-center py-6">
      <Button
        variant="outline"
        disabled={isFirstPage}
        onClick={() => onPage(page - 1)}
        className="border-pink-200 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700 transition-all duration-200"
      >
        <ChevronLeft className="size-4 mr-1" />
        Prev
      </Button>

      <div className="px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
        <span className="text-sm font-medium bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
          Page {page} of {totalPages}
        </span>
      </div>

      <Button
        variant="outline"
        disabled={isLastPage}
        onClick={() => onPage(page + 1)}
        className="border-pink-200 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700 transition-all duration-200"
      >
        Next
        <ChevronRight className="size-4 ml-1" />
      </Button>
    </div>
  );
};
