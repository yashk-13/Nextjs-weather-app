"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Share2, Check } from "lucide-react"
import { toast } from "sonner"
import type { ChatThread } from "@/types/chat"

interface ShareButtonProps {
  thread: ChatThread | null
  disabled?: boolean
}

export function ShareButton({ thread, disabled }: ShareButtonProps) {
  const [isSharing, setIsSharing] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    if (!thread || !thread.messages.length) {
      toast.error("No conversation to share")
      return
    }

    setIsSharing(true)
    try {
      const response = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ thread }),
      })

      if (!response.ok) {
        throw new Error("Failed to share conversation")
      }

      const { shareUrl } = await response.json()

      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast.success("Share link copied to clipboard!")

      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Share error:", error)
      toast.error("Failed to share conversation")
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleShare}
      disabled={disabled || isSharing || !thread?.messages.length}
      className="gap-2"
    >
      {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      {isSharing ? "Sharing..." : copied ? "Copied!" : "Share"}
    </Button>
  )
}
