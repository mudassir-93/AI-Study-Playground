"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Chat, Message, AppSettings, StudyMode } from "@/types";
import { generateId, generateChatTitle } from "@/lib/utils";
import { DEFAULT_MODEL } from "@/lib/models";

interface AppStore {
  // Chats
  chats: Chat[];
  activeChatId: string | null;
  sidebarOpen: boolean;

  // Settings
  settings: AppSettings;

  // Actions
  createChat: (studyMode?: StudyMode) => string;
  deleteChat: (id: string) => void;
  setActiveChat: (id: string) => void;
  addMessage: (chatId: string, message: Omit<Message, "id" | "timestamp">) => string;
  updateMessage: (chatId: string, messageId: string, content: string) => void;
  updateChatTitle: (chatId: string, title: string) => void;
  updateChatPdf: (chatId: string, pdfName: string, pdfText: string) => void;
  clearChats: () => void;
  toggleSidebar: () => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  getActiveChat: () => Chat | undefined;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      chats: [],
      activeChatId: null,
      sidebarOpen: true,
      settings: {
        model: DEFAULT_MODEL,
        temperature: 0.7,
        theme: "system",
        streamingEnabled: true,
        showLineNumbers: true,
      },

      createChat: (studyMode = "default") => {
        const id = generateId();
        const chat: Chat = {
          id,
          title: "New Chat",
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
          model: get().settings.model,
          studyMode,
        };
        set((state) => ({
          chats: [chat, ...state.chats],
          activeChatId: id,
        }));
        return id;
      },

      deleteChat: (id) => {
        set((state) => {
          const remaining = state.chats.filter((c) => c.id !== id);
          const newActiveId =
            state.activeChatId === id
              ? remaining[0]?.id ?? null
              : state.activeChatId;
          return { chats: remaining, activeChatId: newActiveId };
        });
      },

      setActiveChat: (id) => set({ activeChatId: id }),

      addMessage: (chatId, message) => {
        const msgId = generateId();
        const newMsg: Message = {
          ...message,
          id: msgId,
          timestamp: Date.now(),
        };
        set((state) => ({
          chats: state.chats.map((chat) => {
            if (chat.id !== chatId) return chat;
            const messages = [...chat.messages, newMsg];
            return {
              ...chat,
              messages,
              updatedAt: Date.now(),
              title:
                chat.messages.length === 0 && message.role === "user"
                  ? generateChatTitle([newMsg])
                  : chat.title,
            };
          }),
        }));
        return msgId;
      },

      updateMessage: (chatId, messageId, content) => {
        set((state) => ({
          chats: state.chats.map((chat) => {
            if (chat.id !== chatId) return chat;
            return {
              ...chat,
              messages: chat.messages.map((msg) =>
                msg.id === messageId ? { ...msg, content } : msg
              ),
              updatedAt: Date.now(),
            };
          }),
        }));
      },

      updateChatTitle: (chatId, title) => {
        set((state) => ({
          chats: state.chats.map((c) =>
            c.id === chatId ? { ...c, title } : c
          ),
        }));
      },

      updateChatPdf: (chatId, pdfName, pdfText) => {
        set((state) => ({
          chats: state.chats.map((c) =>
            c.id === chatId ? { ...c, pdfName, pdfText } : c
          ),
        }));
      },

      clearChats: () => set({ chats: [], activeChatId: null }),

      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      getActiveChat: () => {
        const state = get();
        return state.chats.find((c) => c.id === state.activeChatId);
      },
    }),
    {
      name: "study-playground-store",
      partialize: (state) => ({
        chats: state.chats,
        activeChatId: state.activeChatId,
        settings: state.settings,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
);
