"use client"

import { LoadingDots } from "./loading-dots"
import { Bot } from "lucide-react"

export function TypingIndicator() {
  return (
    <div className="flex w-full gap-3 px-4 py-3 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
      <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Bot className="h-4 w-4" />
      </div>

      <div className="relative max-w-[85%] rounded-lg px-3 py-2 text-sm leading-relaxed bg-card text-card-foreground border">
        <div className="flex items-center gap-2 text-muted-foreground">
          <LoadingDots size="sm" />
          <span className="text-xs">Assistant is typing...</span>
        </div>
      </div>
    </div>
  )
}
