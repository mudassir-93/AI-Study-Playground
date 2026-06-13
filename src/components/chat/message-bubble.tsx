"use client";

import { useState } from "react";
import { Message } from "@/types";
import { cn } from "@/lib/utils";
import { Copy, Check, User, Bot } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import type { Components } from "react-markdown";

interface MessageBubbleProps {
  message: Message;
  isStreaming: boolean;
  isLast: boolean;
}

export function MessageBubble({ message, isStreaming, isLast }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const isUser = message.role === "user";
  const isEmpty = !message.content && isStreaming;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const components: Components = {
    code(props) {
      const { className, children } = props;
      const match = /language-(\w+)/.exec(className || "");
      const code = String(children).replace(/\n$/, "");
      const isBlock = match != null;

      if (isBlock) {
        return (
          <div className="relative group/code">
            <div className="flex items-center justify-between px-3 py-1.5 bg-zinc-800 rounded-t-md">
              <span className="text-xs text-zinc-400 font-mono">{match[1]}</span>
              <button
                onClick={() => handleCopyCode(code)}
                className="text-xs text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors"
              >
                {copiedCode === code ? (
                  <><Check className="w-3 h-3" /> Copied</>
                ) : (
                  <><Copy className="w-3 h-3" /> Copy</>
                )}
              </button>
            </div>
            <pre className={cn(className, "!rounded-t-none !mt-0")}>
              <code className={className}>{children}</code>
            </pre>
          </div>
        );
      }
      return <code className={className}>{children}</code>;
    },
  };

  return (
    <div className={cn("group flex gap-3 py-3 message-enter", isUser ? "flex-row-reverse" : "flex-row")}>
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
        isUser ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground border border-border"
      )}>
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      <div className={cn("flex flex-col gap-1 max-w-[85%]", isUser ? "items-end" : "items-start")}>
        <div className={cn(
          "rounded-2xl px-4 py-3 text-sm",
          isUser ? "bg-primary text-primary-foreground rounded-tr-sm" : "bg-card border border-border rounded-tl-sm"
        )}>
          {isEmpty ? (
            <div className="flex gap-1 items-center h-5">
              <div className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
              <div className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
              <div className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
            </div>
          ) : isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
          ) : (
            <div className="prose-chat">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={components}
              >
                {message.content}
              </ReactMarkdown>
              {isStreaming && isLast && (
                <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
              )}
            </div>
          )}
        </div>

        {!isUser && message.content && !isStreaming && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-foreground px-1"
          >
            {copied ? (
              <><Check className="w-3 h-3" /> Copied</>
            ) : (
              <><Copy className="w-3 h-3" /> Copy</>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
