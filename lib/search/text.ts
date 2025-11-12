import type { TokenCounts } from './types';

export const normalize = (text: string): string[] =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

export const countTokens = (tokens: string[]): TokenCounts =>
  tokens.reduce<TokenCounts>((acc, token) => {
    acc[token] = (acc[token] ?? 0) + 1;
    return acc;
  }, {});

export const sentenceSplitter = (text: string): string[] =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

export const ensureTerminalPunctuation = (sentence: string): string => {
  if (!sentence) {
    return '';
  }

  return /[.!?]$/.test(sentence) ? sentence : `${sentence}.`;
};
