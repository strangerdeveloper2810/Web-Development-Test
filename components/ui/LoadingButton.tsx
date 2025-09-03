"use client";

import { forwardRef, type ComponentProps } from "react";
import { Button } from "./button";
import { LoadingSpinner } from "./LoadingSpinner";

interface LoadingButtonProps extends ComponentProps<typeof Button> {
  loading?: boolean;
  loadingText?: string;
}

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  (
    { loading = false, loadingText, children, disabled, className, ...props },
    ref
  ) => {
    return (
      <Button
        ref={ref}
        disabled={disabled || loading}
        className={`relative transition-all duration-200 ${
          loading ? "cursor-not-allowed" : ""
        } ${className}`}
        {...props}
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-inherit rounded-inherit">
            <LoadingSpinner size="sm" className="mr-2" />
            {loadingText && <span>{loadingText}</span>}
          </div>
        )}
        <span className={loading ? "opacity-0" : "opacity-100"}>
          {children}
        </span>
      </Button>
    );
  }
);

LoadingButton.displayName = "LoadingButton";
