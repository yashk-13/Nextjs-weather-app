"use client"

import { cn } from "@/lib/utils"

interface LoadingDotsProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function LoadingDots({ className, size = "md" }: LoadingDotsProps) {
  const sizeClasses = {
    sm: "h-1 w-1",
    md: "h-2 w-2",
    lg: "h-3 w-3",
  }

  return (
    <div className={cn("flex items-center space-x-1", className)}>
      <div className={cn("animate-bounce rounded-full bg-current [animation-delay:-0.3s]", sizeClasses[size])}></div>
      <div className={cn("animate-bounce rounded-full bg-current [animation-delay:-0.15s]", sizeClasses[size])}></div>
      <div className={cn("animate-bounce rounded-full bg-current", sizeClasses[size])}></div>
    </div>
  )
}
