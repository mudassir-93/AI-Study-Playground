"use client";

import { useState, useRef, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import { Send, Square, Paperclip, X, FileText, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ChatInputProps {
  onSend: (content: string) => void;
  onStop: () => void;
  isStreaming: boolean;
  chatId: string | null;
  pdfName?: string;
}

export function ChatInput({
  onSend,
  onStop,
  isStreaming,
  chatId,
  pdfName,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { updateChatPdf, createChat, setActiveChat } = useAppStore();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (!input.trim() || isStreaming) return;
    onSend(input.trim());
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const ta = e.target;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
  };

  const handlePdfUpload = async (file: File) => {
    if (!file || file.type !== "application/pdf") {
      toast.error("Please upload a PDF file");
      return;
    }

    setUploadingPdf(true);
    const formData = new FormData();
    formData.append("pdf", file);

    try {
      const res = await fetch("/api/pdf", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Upload failed");

      let targetChatId = chatId;
      if (!targetChatId) {
        targetChatId = createChat("default");
        setActiveChat(targetChatId);
      }

      updateChatPdf(targetChatId, data.filename, data.text);
      toast.success(
        `PDF loaded: ${data.pages} pages, ~${data.wordCount.toLocaleString()} words`
      );
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Upload failed";
      toast.error(message);
    } finally {
      setUploadingPdf(false);
    }
  };

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handlePdfUpload(file);
    },
    [chatId]
  );

  const removePdf = () => {
    if (chatId) {
      updateChatPdf(chatId, "", "");
      toast.info("PDF removed");
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto w-full">
      {/* PDF indicator */}
      {pdfName && (
        <div className="flex items-center gap-2 mb-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/20 text-sm">
          <FileText className="w-4 h-4 text-primary flex-shrink-0" />
          <span className="text-primary font-medium truncate flex-1">{pdfName}</span>
          <button
            onClick={removePdf}
            className="text-primary/60 hover:text-primary transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Input area */}
      <div
        className={cn(
          "relative flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-sm transition-colors",
          isDragging
            ? "border-primary border-dashed bg-primary/5"
            : "border-border hover:border-primary/50 focus-within:border-primary"
        )}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
      >
        {/* PDF Upload button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadingPdf}
          className="flex-shrink-0 p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-50"
          title="Upload PDF"
        >
          {uploadingPdf ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Paperclip className="w-5 h-5" />
          )}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handlePdfUpload(file);
            e.target.value = "";
          }}
        />

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleTextareaChange}
          onKeyDown={handleKeyDown}
          placeholder={
            isDragging
              ? "Drop PDF here…"
              : pdfName
              ? "Ask about the PDF…"
              : "Message the AI… (Shift+Enter for new line)"
          }
          rows={1}
          className="flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground min-h-[36px] max-h-[200px] py-2 px-1 leading-relaxed"
        />

        {/* Send / Stop button */}
        <button
          onClick={isStreaming ? onStop : handleSend}
          disabled={!isStreaming && !input.trim()}
          className={cn(
            "flex-shrink-0 p-2 rounded-xl transition-all",
            isStreaming
              ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
              : input.trim()
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          )}
        >
          {isStreaming ? (
            <Square className="w-4 h-4 fill-current" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-2 opacity-60">
        AI can make mistakes. Verify important information.
      </p>
    </div>
  );
}
