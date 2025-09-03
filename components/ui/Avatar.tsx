"use client";

interface AvatarProps {
  name?: string;
  size?: "sm" | "md" | "lg";
}

export const Avatar = ({ name, size = "md" }: AvatarProps) => {
  const initial = (name?.[0] ?? "U").toUpperCase();
  
  const sizeClasses = {
    sm: "size-6 text-xs",
    md: "size-8 text-xs", 
    lg: "size-12 text-sm"
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-white/10 border border-white/15 grid place-items-center font-medium`}>
      {initial}
    </div>
  );
};
