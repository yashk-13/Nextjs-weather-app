"use client";

import { Button } from "@/components/ui/button";
import { Trash2, MessageSquarePlus } from "lucide-react";
import { ShareButton } from "./share-button";
import { ThemeToggle } from "@/components/theme-toggle";
import type { ChatThread } from "@/types/chat";

interface ChatHeaderProps {
  title?: string;
  onClearChat?: () => void;
  onNewChat?: () => void;
  currentThread?: ChatThread | null;
  isSharedView?: boolean;
}

export function ChatHeader({
  title = "Weather Assistant",
  onClearChat,
  onNewChat,
  currentThread,
  isSharedView = false
}: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b  px-3 sm:px-4 py-3 safe-area-inset">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        <h1 className="font-semibold text-card-foreground text-sm sm:text-base truncate px-2">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        <ThemeToggle />

        {!isSharedView && (
          <ShareButton
            thread={currentThread ?? null}
            disabled={!currentThread?.messages.length}
          />
        )}

        {!isSharedView && onNewChat && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onNewChat}
            className="h-8 w-8 hover:bg-accent hover:text-accent-foreground touch-manipulation"
          >
            <MessageSquarePlus className="h-4 w-4" />
          </Button>
        )}

        {!isSharedView && onClearChat && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearChat}
            className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground touch-manipulation"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
