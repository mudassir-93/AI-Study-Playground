"use client";

import { useEffect, useRef, useState } from "react";
import { useAppStore } from "@/lib/store";
import { MessageBubble } from "./message-bubble";
import { ChatInput } from "./chat-input";
import { ChatHeader } from "./chat-header";
import { WelcomeScreen } from "./welcome-screen";
import { Message } from "@/types";
import { generateId } from "@/lib/utils";
import { getStudyMode } from "@/lib/study-modes";
import { toast } from "sonner";

export function ChatArea() {
  const {
    activeChatId,
    chats,
    addMessage,
    updateMessage,
    settings,
    createChat,
    setActiveChat,
  } = useAppStore();

  const activeChat = chats.find((c) => c.id === activeChatId);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages.length, streamingMsgId]);

  const handleSend = async (content: string, pdfOverride?: string) => {
    if (!content.trim() || isStreaming) return;

    let chatId = activeChatId;
    if (!chatId) {
      chatId = createChat("default");
      setActiveChat(chatId);
    }

    const chat = useAppStore.getState().chats.find((c) => c.id === chatId);
    const pdfContext = pdfOverride ?? chat?.pdfText;

    // Add user message
    addMessage(chatId, { role: "user", content });

    // Add placeholder assistant message
    const assistantMsgId = generateId();
    const placeholderMsg: Omit<Message, "id" | "timestamp"> = {
      role: "assistant",
      content: "",
    };
    const msgId = addMessage(chatId, placeholderMsg);
    setStreamingMsgId(msgId);
    setIsStreaming(true);

    abortRef.current = new AbortController();

    try {
      const currentChat = useAppStore.getState().chats.find((c) => c.id === chatId);
      const history = (currentChat?.messages ?? [])
        .filter((m) => m.id !== msgId)
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history,
          model: settings.model,
          temperature: settings.temperature,
          studyMode: currentChat?.studyMode || "default",
          pdfContext: pdfContext || null,
        }),
        signal: abortRef.current.signal,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to get response");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        updateMessage(chatId!, msgId, accumulated);
      }
    } catch (error: unknown) {
      if (error instanceof Error && error.name === "AbortError") {
        // User stopped generation
      } else {
        const msg = error instanceof Error ? error.message : "Something went wrong";
        toast.error(msg);
        updateMessage(chatId!, msgId, `⚠️ Error: ${msg}`);
      }
    } finally {
      setIsStreaming(false);
      setStreamingMsgId(null);
      abortRef.current = null;
    }
  };

  const handleStop = () => {
    abortRef.current?.abort();
  };

  const studyMode = getStudyMode(activeChat?.studyMode || "default");

  return (
    <div className="flex flex-col h-full">
      <ChatHeader
        chat={activeChat}
        studyMode={studyMode}
        isStreaming={isStreaming}
      />

      <div className="flex-1 overflow-y-auto">
        {!activeChat || activeChat.messages.length === 0 ? (
          <WelcomeScreen onSelectMode={(mode) => {
            const id = createChat(mode);
            setActiveChat(id);
          }} />
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-1">
            {activeChat.messages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={message}
                isStreaming={streamingMsgId === message.id}
                isLast={index === activeChat.messages.length - 1}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="flex-shrink-0">
        <ChatInput
          onSend={handleSend}
          onStop={handleStop}
          isStreaming={isStreaming}
          chatId={activeChatId}
          pdfName={activeChat?.pdfName}
        />
      </div>
    </div>
  );
}
