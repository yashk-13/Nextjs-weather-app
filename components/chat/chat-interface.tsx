"use client";

import { useChat } from "@/hooks/use-chat";
import { MessageBubble } from "./message-bubble";
import { MessageInput } from "./message-input";
import { ChatHeader } from "./chat-header";
import { TypingIndicator } from "@/components/ui/typing-indicator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export function ChatInterface() {
  const {
    currentThread,
    isLoading,
    error,
    messagesEndRef,
    sendMessage,
    clearChat,
    createNewThread
  } = useChat();

  const messages = currentThread?.messages || [];

  return (
    <div className="flex mobile-vh flex-col  safe-area-inset">
      <ChatHeader
        title={currentThread?.title || "Weather Assistant"}
        onClearChat={clearChat}
        onNewChat={createNewThread}
        currentThread={currentThread}
      />

      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto mobile-scroll">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center p-4 sm:p-8">
              <div className="text-center animate-in fade-in-0 slide-in-from-bottom-4 duration-500 max-w-sm">
                <div className="mx-auto mb-4 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-primary">
                  <span className="text-lg sm:text-2xl font-bold text-primary-foreground">
                    W
                  </span>
                </div>
                <h2 className="mb-2 text-lg sm:text-xl font-semibold text-foreground">
                  Welcome to Weather Assistant
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Ask me anything about the weather and I'll help you out!
                </p>
              </div>
            </div>
          ) : (
            <div className="pb-4">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}

              {isLoading && <TypingIndicator />}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="px-3 sm:px-4 pb-2">
          <Alert
            variant="destructive"
            className="animate-in slide-in-from-bottom-2 duration-300"
          >
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">{error}</AlertDescription>
          </Alert>
        </div>
      )}

      <MessageInput onSendMessage={sendMessage} isLoading={isLoading} />
    </div>
  );
}
