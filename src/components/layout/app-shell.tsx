"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { Sidebar } from "@/components/sidebar/sidebar";
import { ChatArea } from "@/components/chat/chat-area";
import { cn } from "@/lib/utils";

export function AppShell() {
  const { sidebarOpen, activeChatId, chats } = useAppStore();

  // Hydration guard — make sure chats are loaded
  useEffect(() => {
    // nothing needed, zustand persist handles this
  }, []);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div
        className={cn(
          "sidebar-transition flex-shrink-0 overflow-hidden",
          sidebarOpen ? "w-64" : "w-0"
        )}
      >
        <div className="w-64 h-full">
          <Sidebar />
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => useAppStore.getState().toggleSidebar()}
        />
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        <ChatArea />
      </main>
    </div>
  );
}
