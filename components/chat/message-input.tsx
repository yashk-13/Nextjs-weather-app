"use client";

import type React from "react";

import { useState, useRef, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

export function MessageInput({
  onSendMessage,
  isLoading,
  disabled
}: MessageInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim() && !isLoading && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);

    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
  };

  return (
    <div className="border rounded-2xl w-1/2 sm:max-w-3/4 self-center mb-2  p-3 sm:p-4 animate-in slide-in-from-bottom-2 duration-300 safe-area-inset">
      <div className="flex items-end  justify-end gap-2 m-1 ">
        <div className="flex-1">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask about the weather..."
            disabled={isLoading || disabled}
            className={cn(
              "min-h-[44px] max-h-[120px] resize-none   text-foreground placeholder:text-muted-foreground text-base sm:text-xs",
              "focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200 touch-manipulation",
              isLoading && "opacity-75 cursor-not-allowed"
            )}
            rows={1}
          />
        </div>
        <Button
          onClick={handleSend}
          disabled={!message.trim() || isLoading || disabled}
          size="icon"
          className={cn(
            "h-11 w-11 bg-black  dark:bg-white shrink-0 transition-all duration-200 touch-manipulation",
            !isLoading && "hover:scale-105 active:scale-95",
            isLoading && "cursor-not-allowed"
          )}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4 transition-transform duration-200" />
          )}
        </Button>
      </div>

      <div className="mt-2 mx-2 text-xs text-muted-foreground hidden sm:block">
        {isLoading
          ? "Sending message..."
          : "Press Enter to send, Shift+Enter for new line"}
      </div>
    </div>
  );
}
