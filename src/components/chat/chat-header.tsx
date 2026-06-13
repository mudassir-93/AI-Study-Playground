"use client";

import { Chat } from "@/types";
import { StudyModeConfig } from "@/types";
import { useAppStore } from "@/lib/store";
import { Menu, FileText, Zap } from "lucide-react";
import { FREE_MODELS } from "@/lib/models";
import { cn } from "@/lib/utils";

interface ChatHeaderProps {
  chat?: Chat;
  studyMode: StudyModeConfig;
  isStreaming: boolean;
}

export function ChatHeader({ chat, studyMode, isStreaming }: ChatHeaderProps) {
  const { toggleSidebar, settings } = useAppStore();

  const currentModel = FREE_MODELS.find((m) => m.id === settings.model);

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-background/80 backdrop-blur-sm flex-shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
          title="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-lg">{studyMode.icon}</span>
          <div>
            <h1 className="text-sm font-semibold text-foreground leading-none">
              {chat?.title && chat.title !== "New Chat"
                ? chat.title.length > 35
                  ? chat.title.substring(0, 35) + "…"
                  : chat.title
                : studyMode.label + " Mode"}
            </h1>
            {chat?.pdfName && (
              <div className="flex items-center gap-1 mt-0.5">
                <FileText className="w-3 h-3 text-primary" />
                <span className="text-xs text-primary truncate max-w-[150px]">
                  {chat.pdfName}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {isStreaming && (
          <div className="flex items-center gap-1.5 text-xs text-primary">
            <Zap className="w-3.5 h-3.5 animate-pulse" />
            <span>Generating…</span>
          </div>
        )}

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted text-xs text-muted-foreground">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="hidden sm:inline">{currentModel?.name || "AI"}</span>
          <span className="text-xs opacity-60">Free</span>
        </div>
      </div>
    </header>
  );
}
