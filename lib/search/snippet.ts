import {
  SNIPPET_FALLBACK_LENGTH,
  SNIPPET_HEADROOM,
  SNIPPET_TAILROOM,
} from './constants';
import type { PreparedFaq } from './types';

const fallbackSnippet = (body: string): string =>
  body.slice(0, SNIPPET_FALLBACK_LENGTH).trimEnd() + (body.length > SNIPPET_FALLBACK_LENGTH ? '…' : '');

export const buildSnippet = (faq: PreparedFaq, tokens: string[]): string => {
  if (tokens.length === 0) {
    return fallbackSnippet(faq.body);
  }

  let bestIndex = Number.MAX_SAFE_INTEGER;

  tokens.forEach((token) => {
    const index = faq.lowerBody.indexOf(token);
    if (index >= 0 && index < bestIndex) {
      bestIndex = index;
    }
  });

  if (bestIndex === Number.MAX_SAFE_INTEGER) {
    return fallbackSnippet(faq.body);
  }

  const start = Math.max(0, bestIndex - SNIPPET_HEADROOM);
  const end = Math.min(faq.body.length, bestIndex + SNIPPET_TAILROOM);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < faq.body.length ? '…' : '';

  return `${prefix}${faq.body.slice(start, end).trim()}${suffix}`;
};
