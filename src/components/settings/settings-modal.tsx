"use client";

import { useAppStore } from "@/lib/store";
import { FREE_MODELS } from "@/lib/models";
import { useTheme } from "next-themes";
import { X, Sun, Moon, Monitor, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { settings, updateSettings } = useAppStore();
  const { theme, setTheme } = useTheme();

  // Sync theme
  useEffect(() => {
    if (settings.theme) setTheme(settings.theme);
  }, []);

  const handleTheme = (t: "light" | "dark" | "system") => {
    setTheme(t);
    updateSettings({ theme: t });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">Settings</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Theme */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-3">
              Appearance
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "light", label: "Light", Icon: Sun },
                { value: "dark", label: "Dark", Icon: Moon },
                { value: "system", label: "System", Icon: Monitor },
              ].map(({ value, label, Icon }) => (
                <button
                  key={value}
                  onClick={() => handleTheme(value as "light" | "dark" | "system")}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-xl border text-sm transition-all",
                    (theme || settings.theme) === value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Model selector */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-3">
              AI Model
            </label>
            <div className="space-y-2">
              {FREE_MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => updateSettings({ model: model.id })}
                  className={cn(
                    "w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all",
                    settings.model === model.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  )}
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-2 flex-shrink-0 mt-0.5 transition-colors",
                      settings.model === model.id
                        ? "border-primary bg-primary"
                        : "border-muted-foreground"
                    )}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {model.name}
                      </span>
                      <span className="text-xs px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">
                        Free
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                      {model.description}
                    </p>
                    <p className="text-xs text-muted-foreground opacity-60 mt-0.5">
                      {(model.contextLength / 1000).toFixed(0)}K context ·{" "}
                      {model.provider}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Temperature */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-foreground">
                Temperature
              </label>
              <span className="text-sm font-mono text-primary">
                {settings.temperature.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={settings.temperature}
              onChange={(e) =>
                updateSettings({ temperature: parseFloat(e.target.value) })
              }
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Precise (0.0)</span>
              <span>Creative (1.0)</span>
            </div>
          </div>

          {/* Streaming toggle */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-foreground">
                Streaming responses
              </div>
              <div className="text-xs text-muted-foreground">
                Show text as it generates
              </div>
            </div>
            <button
              onClick={() =>
                updateSettings({ streamingEnabled: !settings.streamingEnabled })
              }
              className={cn(
                "relative w-10 h-6 rounded-full transition-colors",
                settings.streamingEnabled ? "bg-primary" : "bg-muted"
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform",
                  settings.streamingEnabled ? "translate-x-4" : "translate-x-0.5"
                )}
              />
            </button>
          </div>

          {/* API Key notice */}
          <div className="flex items-start gap-2 p-3 rounded-xl bg-muted text-xs text-muted-foreground">
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <p>
              This app uses your{" "}
              <code className="font-mono text-primary">OPENROUTER_API_KEY</code>{" "}
              environment variable. Get a free key at{" "}
              <a
                href="https://openrouter.ai/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-primary"
              >
                openrouter.ai/keys
              </a>
              . All listed models are free to use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
