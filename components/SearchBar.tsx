"use client";

import { X, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar = ({ 
  value, 
  onChange, 
  placeholder = "Search posts..." 
}: SearchBarProps) => {
  const handleClear = () => onChange("");
  
  return (
    <div className="flex items-center gap-2">
      <div className="relative flex-1">
        <Input 
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-9 pr-9 transition-all duration-200 focus:shadow-md focus:shadow-pink-500/10"
        />
        <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground pointer-events-none" />
        {value && (
          <button 
            aria-label="Clear search"
            className="absolute right-2 top-2 text-muted-foreground hover:text-pink-500 transition-colors duration-200"
            onClick={handleClear}
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      {value && (
        <Button 
          variant="outline" 
          onClick={handleClear}
          className="border-pink-200 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700 transition-all duration-200"
        >
          Clear
        </Button>
      )}
    </div>
  );
};
