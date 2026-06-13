"use client";

import { StudyMode } from "@/types";
import { STUDY_MODES } from "@/lib/study-modes";
import { useAppStore } from "@/lib/store";
import { BookOpen, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { FREE_MODELS } from "@/lib/models";

interface WelcomeScreenProps {
  onSelectMode: (mode: StudyMode) => void;
}

export function WelcomeScreen({ onSelectMode }: WelcomeScreenProps) {
  const { settings } = useAppStore();
  const currentModel = FREE_MODELS.find((m) => m.id === settings.model);

  const suggestions = [
    "Explain the Pythagorean theorem with examples",
    "Create flashcards for photosynthesis",
    "Quiz me on World War II history",
    "Make a formula sheet for calculus",
    "Summarize Newton's laws of motion",
    "Help me write notes on DNA replication",
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-12 max-w-2xl mx-auto">
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
          <BookOpen className="w-7 h-7 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-1">
          AI Study Playground
        </h1>
        <p className="text-muted-foreground text-sm text-center">
          Powered by{" "}
          <span className="text-primary font-medium">{currentModel?.name}</span>{" "}
          · Free AI · No limits
        </p>
      </div>

      {/* Study Modes */}
      <div className="w-full mb-8">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 text-center">
          Choose a study mode
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {STUDY_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onSelectMode(mode.id as StudyMode)}
              className={cn(
                "flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-accent transition-all text-center group"
              )}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {mode.icon}
              </span>
              <div>
                <div className="text-sm font-medium text-foreground">
                  {mode.label}
                </div>
                <div className="text-xs text-muted-foreground leading-tight">
                  {mode.description}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div className="w-full">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 text-center">
          Try asking
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => {
                // Trigger default chat with this message
                const store = useAppStore.getState();
                const id = store.createChat("default");
                store.setActiveChat(id);
                // We'll rely on parent to handle the send
                setTimeout(() => {
                  const event = new CustomEvent("suggestion-click", {
                    detail: s,
                  });
                  window.dispatchEvent(event);
                }, 100);
              }}
              className="flex items-start gap-2 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-accent transition-all text-left text-sm text-muted-foreground hover:text-foreground group"
            >
              <Sparkles className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-primary opacity-60 group-hover:opacity-100" />
              <span>{s}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
