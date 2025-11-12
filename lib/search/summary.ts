import {
  MAX_SUMMARY_SENTENCES,
  MIN_SUMMARY_SENTENCES,
} from './constants';
import { ensureTerminalPunctuation, sentenceSplitter } from './text';
import type { PreparedFaq } from './types';

export const buildSummary = (faqs: PreparedFaq[]): string | undefined => {
  if (faqs.length === 0) {
    return undefined;
  }

  const summarySentences: string[] = [];

  faqs.every((faq) => {
    if (summarySentences.length >= MAX_SUMMARY_SENTENCES) {
      return false;
    }

    const [primary, ...rest] = sentenceSplitter(faq.body);
    const leadSentence = primary
      ? `${faq.title.trim()}: ${ensureTerminalPunctuation(primary)}`
      : `${faq.title.trim()} covers this topic in more detail.`;

    summarySentences.push(leadSentence);

    if (summarySentences.length < MIN_SUMMARY_SENTENCES && rest.length > 0) {
      summarySentences.push(ensureTerminalPunctuation(rest[0]));
    }

    return summarySentences.length < MAX_SUMMARY_SENTENCES;
  });

  if (summarySentences.length < MIN_SUMMARY_SENTENCES) {
    const fallback = faqs[0];
    if (fallback) {
      summarySentences.push(`Refer to FAQ ${fallback.id} for additional guidance.`);
    }
  }

  return summarySentences.slice(0, MAX_SUMMARY_SENTENCES).join(' ');
};
