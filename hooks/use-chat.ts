"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import type { Message, ChatThread, ChatState } from "@/types/chat"

export function useChat() {
  const [state, setState] = useState<ChatState>({
    currentThread: null,
    threads: [],
    isLoading: false,
    error: null,
  })

  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [state.currentThread?.messages, scrollToBottom])

  const createNewThread = useCallback(() => {
    const newThread: ChatThread = {
      id: crypto.randomUUID(),
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setState((prev) => ({
      ...prev,
      currentThread: newThread,
      threads: [newThread, ...prev.threads],
    }))

    return newThread
  }, [])

  const addMessage = useCallback((content: string, role: "user" | "assistant", isStreaming = false) => {
    const message: Message = {
      id: crypto.randomUUID(),
      content,
      role,
      timestamp: new Date(),
      isStreaming,
    }

    setState((prev) => {
      if (!prev.currentThread) return prev

      const updatedThread = {
        ...prev.currentThread,
        messages: [...prev.currentThread.messages, message],
        updatedAt: new Date(),
        title: prev.currentThread.messages.length === 0 ? content.slice(0, 30) + "..." : prev.currentThread.title,
      }

      return {
        ...prev,
        currentThread: updatedThread,
        threads: prev.threads.map((thread) => (thread.id === updatedThread.id ? updatedThread : thread)),
      }
    })

    return message
  }, [])

  const updateMessage = useCallback((messageId: string, content: string, isStreaming = false) => {
    setState((prev) => {
      if (!prev.currentThread) return prev

      const updatedThread = {
        ...prev.currentThread,
        messages: prev.currentThread.messages.map((msg) =>
          msg.id === messageId ? { ...msg, content, isStreaming } : msg,
        ),
        updatedAt: new Date(),
      }

      return {
        ...prev,
        currentThread: updatedThread,
        threads: prev.threads.map((thread) => (thread.id === updatedThread.id ? updatedThread : thread)),
      }
    })
  }, [])

  const sendMessage = useCallback(
    async (content: string) => {
      if (!state.currentThread) {
        createNewThread()
      }

      setState((prev) => ({ ...prev, isLoading: true, error: null }))

      // Add user message
      addMessage(content, "user")

      try {
        // Add assistant message with streaming placeholder
        const assistantMessage = addMessage("", "assistant", true)

        // TODO: Replace with actual API call
        // Simulate streaming response
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: content }),
        })

        if (!response.ok) {
          throw new Error("Failed to send message")
        }

        // Simulate streaming
        const reader = response.body?.getReader()
        let accumulatedContent = ""

        if (reader) {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break

            const chunk = new TextDecoder().decode(value)
            accumulatedContent += chunk
            updateMessage(assistantMessage.id, accumulatedContent, true)
          }
        }

        // Mark streaming as complete
        updateMessage(assistantMessage.id, accumulatedContent, false)
      } catch (error) {
        setState((prev) => ({
          ...prev,
          error: error instanceof Error ? error.message : "An error occurred",
        }))
      } finally {
        setState((prev) => ({ ...prev, isLoading: false }))
      }
    },
    [state.currentThread, createNewThread, addMessage, updateMessage],
  )

  const clearChat = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentThread: null,
    }))
  }, [])

  const selectThread = useCallback((threadId: string) => {
    setState((prev) => ({
      ...prev,
      currentThread: prev.threads.find((thread) => thread.id === threadId) || null,
    }))
  }, [])

  return {
    ...state,
    messagesEndRef,
    sendMessage,
    clearChat,
    createNewThread,
    selectThread,
  }
}
