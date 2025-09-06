"use client";

import type { Message } from "@/types/chat";
import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";
import { LoadingDots } from "@/components/ui/loading-dots";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isStreaming = message.isStreaming;

  return (
    <div
      className={cn(
        "flex w-full gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 animate-in fade-in-0 slide-in-from-bottom-2 duration-300",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {!isUser && (
        <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 select-none items-center justify-center rounded-full  text-primary-foreground">
          <Bot className="h-3 w-3 sm:h-4 sm:w-4" />
        </div>
      )}

      <div
        className={cn(
          "relative max-w-[85%] sm:max-w-[80%] rounded-lg px-3 py-2 text-sm leading-relaxed transition-all duration-200 touch-manipulation",
          isUser
            ? "bg-primary text-primary-foreground ml-auto"
            : "bg-card text-card-foreground border",
          isStreaming && "animate-pulse"
        )}
      >
        {message.content ||
          (isStreaming && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <LoadingDots size="sm" />
            </div>
          ))}

        {isStreaming && message.content && (
          <span className="inline-block h-4 w-0.5 animate-pulse bg-foreground ml-1 transition-opacity duration-500" />
        )}
      </div>

      {isUser && (
        <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 select-none items-center justify-center rounded-full bg-accent text-accent-foreground">
          <User className="h-3 w-3 sm:h-4 sm:w-4" />
        </div>
      )}
    </div>
  );
}
