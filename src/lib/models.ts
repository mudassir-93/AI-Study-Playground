import { ModelOption } from "@/types";

export const FREE_MODELS: ModelOption[] = [
  {
    id: "qwen/qwen3-235b-a22b:free",
    name: "Qwen3 Next 80B",
    description: "Best overall — general-purpose, multilingual, tool use. Top pick for study.",
    contextLength: 262000,
    isFree: true,
    provider: "Qwen",
  },
  {
    id: "nousresearch/hermes-3-llama-3.1-405b:free",
    name: "Hermes 3 405B",
    description: "Advanced reasoning & agents. Best for complex problems and coding.",
    contextLength: 131000,
    isFree: true,
    provider: "Nous Research",
  },
  {
    id: "meta-llama/llama-3.3-70b-instruct:free",
    name: "Llama 3.3 70B",
    description: "Excellent chat, writing, and reasoning. Reliable everyday model.",
    contextLength: 131000,
    isFree: true,
    provider: "Meta",
  },
  {
    id: "qwen/qwen3-coder:free",
    name: "Qwen3 Coder 480B",
    description: "Best coding model. Handles huge codebases with 1M token context.",
    contextLength: 1050000,
    isFree: true,
    provider: "Qwen",
  },
  {
    id: "liquid/lfm-2.5:free",
    name: "LFM 2.5 1.2B Thinking",
    description: "Fast reasoning, RAG, and extraction. Best lightweight thinking model.",
    contextLength: 33000,
    isFree: true,
    provider: "LiquidAI",
  },
  {
    id: "meta-llama/llama-3.2-3b-instruct:free",
    name: "Llama 3.2 3B",
    description: "Lightweight and fast. Great for quick questions and simple tasks.",
    contextLength: 131000,
    isFree: true,
    provider: "Meta",
  },
  {
    id: "venice-uncensored/dolphin-mistral-24b:free",
    name: "Venice Uncensored 24B",
    description: "Unrestricted assistant based on Mistral. Good for creative tasks.",
    contextLength: 33000,
    isFree: true,
    provider: "Venice AI",
  },
  {
    id: "nvidia/nemotron-3.5-content-safety:free",
    name: "Nemotron Safety 3.5",
    description: "Vision-capable, multilingual, and safety-focused. 128K context.",
    contextLength: 128000,
    isFree: true,
    provider: "NVIDIA",
  },
  {
    id: "openrouter/auto:free",
    name: "Auto Router (Free)",
    description: "Automatically picks the best available free model for your prompt.",
    contextLength: 200000,
    isFree: true,
    provider: "OpenRouter",
  },
];

export const DEFAULT_MODEL = FREE_MODELS[0].id;
