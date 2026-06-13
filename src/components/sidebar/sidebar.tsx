"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { groupChatsByDate } from "@/lib/utils";
import { STUDY_MODES } from "@/lib/study-modes";
import { StudyMode } from "@/types";
import {
  Plus,
  Trash2,
  Settings,
  BookOpen,
  MessageSquare,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SettingsModal } from "@/components/settings/settings-modal";
import { toast } from "sonner";

export function Sidebar() {
  const {
    chats,
    activeChatId,
    createChat,
    deleteChat,
    setActiveChat,
    clearChats,
  } = useAppStore();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showStudyModes, setShowStudyModes] = useState(false);
  const [hoveredChat, setHoveredChat] = useState<string | null>(null);

  const grouped = groupChatsByDate(chats);

  const handleNewChat = () => {
    const id = createChat("default");
    setActiveChat(id);
  };

  const handleStudyMode = (mode: StudyMode) => {
    const id = createChat(mode);
    setActiveChat(id);
    setShowStudyModes(false);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteChat(id);
    toast.success("Chat deleted");
  };

  return (
    <>
      <aside className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
        {/* Header */}
        <div className="p-3 flex-shrink-0">
          <div className="flex items-center gap-2 px-2 py-1.5 mb-3">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm text-sidebar-foreground">
              Study Playground
            </span>
          </div>

          {/* New Chat Button */}
          <button
            onClick={handleNewChat}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </button>

          {/* Study Modes */}
          <button
            onClick={() => setShowStudyModes(!showStudyModes)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 mt-1 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 opacity-60" />
              Study Modes
            </span>
            {showStudyModes ? (
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            )}
          </button>

          {showStudyModes && (
            <div className="mt-1 space-y-0.5">
              {STUDY_MODES.filter((m) => m.id !== "default").map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => handleStudyMode(mode.id as StudyMode)}
                  className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                >
                  <span className="text-base">{mode.icon}</span>
                  <div className="text-left">
                    <div className="font-medium text-xs">{mode.label}</div>
                    <div className="text-xs opacity-50 leading-none">
                      {mode.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto px-2 pb-2">
          {chats.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-20" />
              <p className="text-xs text-muted-foreground">No chats yet</p>
              <p className="text-xs text-muted-foreground opacity-70">
                Start a new chat above
              </p>
            </div>
          ) : (
            Object.entries(grouped).map(([label, dateChats]) => (
              <div key={label} className="mb-3">
                <div className="px-3 py-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {label}
                </div>
                <div className="space-y-0.5">
                  {dateChats.map((chat) => (
                    <div
                      key={chat.id}
                      className="relative group"
                      onMouseEnter={() => setHoveredChat(chat.id)}
                      onMouseLeave={() => setHoveredChat(null)}
                    >
                      <button
                        onClick={() => setActiveChat(chat.id)}
                        className={cn(
                          "w-full flex items-start gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors",
                          activeChatId === chat.id
                            ? "bg-sidebar-accent text-sidebar-foreground font-medium"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                        )}
                      >
                        <span className="text-sm flex-shrink-0 mt-0.5">
                          {STUDY_MODES.find((m) => m.id === chat.studyMode)
                            ?.icon || "💬"}
                        </span>
                        <span className="truncate text-xs leading-5">
                          {chat.title}
                        </span>
                      </button>

                      {hoveredChat === chat.id && (
                        <button
                          onClick={(e) => handleDelete(e, chat.id)}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive transition-all"
                          title="Delete chat"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-2 border-t border-sidebar-border flex-shrink-0">
          {chats.length > 0 && (
            <button
              onClick={() => {
                clearChats();
                toast.success("All chats cleared");
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors mb-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear all chats
            </button>
          )}
          <button
            onClick={() => setSettingsOpen(true)}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <Settings className="w-4 h-4 opacity-60" />
            Settings
          </button>
        </div>
      </aside>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
