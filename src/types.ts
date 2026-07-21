export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  model?: string;
  metrics?: {
    speed?: number; // tokens/sec
    latency?: number; // seconds
    tokens?: number; // token count
    provider?: string; // e.g. "Groq", "Google", "DeepSeek"
  };
}

export interface ChatModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  icon: string;
}

export interface PromptItem {
  label: string;
  prompt: string;
  emoji: string;
}

export interface PromptCategory {
  id: string;
  title: string;
  description: string;
  items: PromptItem[];
}
