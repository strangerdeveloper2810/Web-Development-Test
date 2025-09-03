"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

const SORT_FIELDS = [
  { value: "id", label: "Newest" },
  { value: "title", label: "Title" },
  { value: "views", label: "Views" },
  { value: "userId", label: "User ID" },
] as const;

const LIMIT_OPTIONS = [10, 20, 50, 100] as const;

interface FilterState {
  sortBy: string;
  order: "asc" | "desc";
  limit: number;
}

interface FilterBarProps {
  sortBy: string;
  order: "asc" | "desc";
  limit: number;
  onChange: (state: FilterState) => void;
}

export const FilterBar = ({
  sortBy,
  order,
  limit,
  onChange,
}: FilterBarProps) => {
  const handleOrderChange = (newOrder: "asc" | "desc") => {
    onChange({ sortBy, order: newOrder, limit });
  };

  const handleLimitChange = (value: string) => {
    onChange({ sortBy, order, limit: Number(value) });
  };

  const handleSortChange = (value: string) => {
    onChange({ sortBy: value, order, limit });
  };

  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
      <div className="flex items-center gap-2">
        <div className="inline-flex rounded-md border border-pink-200 overflow-hidden">
          <Button
            variant={order === "desc" ? "default" : "ghost"}
            onClick={() => handleOrderChange("desc")}
            className={
              order === "desc"
                ? "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
                : "hover:bg-pink-50"
            }
          >
            Desc
          </Button>
          <Button
            variant={order === "asc" ? "default" : "ghost"}
            onClick={() => handleOrderChange("asc")}
            className={
              order === "asc"
                ? "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
                : "hover:bg-pink-50"
            }
          >
            Asc
          </Button>
        </div>

        <Select value={String(limit)} onValueChange={handleLimitChange}>
          <SelectTrigger className="w-[120px] border-pink-200 focus:border-pink-300 focus:ring-pink-500">
            <SelectValue placeholder="Limit" />
          </SelectTrigger>
          <SelectContent>
            {LIMIT_OPTIONS.map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}/page
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Select value={sortBy} onValueChange={handleSortChange}>
        <SelectTrigger className="w-[200px] border-pink-200 focus:border-pink-300 focus:ring-pink-500">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SORT_FIELDS.map((field) => (
            <SelectItem key={field.value} value={field.value}>
              {field.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
