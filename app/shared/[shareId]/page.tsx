"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { MessageBubble } from "@/components/chat/message-bubble"
import { ChatHeader } from "@/components/chat/chat-header"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { SharedConversation } from "@/types/chat"

export default function SharedConversationPage() {
  const params = useParams()
  const shareId = params.shareId as string
  const [conversation, setConversation] = useState<SharedConversation | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSharedConversation = async () => {
      try {
        const response = await fetch(`/api/share?shareId=${shareId}`)

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || "Failed to load conversation")
        }

        const data = await response.json()
        setConversation(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    if (shareId) {
      fetchSharedConversation()
    }
  }, [shareId])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading shared conversation...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center p-4">
        <div className="text-center max-w-md">
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <Link href="/">
            <Button>
              <ExternalLink className="mr-2 h-4 w-4" />
              Start New Chat
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  if (!conversation) {
    return null
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <ChatHeader title={`${conversation.title} (Shared)`} isSharedView={true} />

      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto">
          <div className="pb-4">
            {conversation.messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        </div>
      </div>

      <div className="border-t bg-background p-4">
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <span>This is a shared conversation</span>
          <Link href="/">
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              Start Your Own Chat
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
