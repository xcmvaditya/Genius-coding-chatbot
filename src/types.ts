/**
 * Types for the Genius AI Workspace
 */

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface SandboxCode {
  html: string;
  css: string;
  js: string;
}

export interface QuickPrompt {
  label: string;
  prompt: string;
  iconName: string;
}

export interface RegExpResult {
  pattern: string;
  testString: string;
  isValidPattern: boolean;
  matches: {
    text: string;
    index: number;
    groups?: { [key: string]: string };
  }[];
}

export interface JSONResult {
  raw: string;
  formatted: string;
  isValid: boolean;
  error?: string;
}
