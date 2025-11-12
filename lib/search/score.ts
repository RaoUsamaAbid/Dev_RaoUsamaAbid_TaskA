import {
  BODY_CONTAINS_BONUS,
  BODY_MATCH_WEIGHT,
  TITLE_CONTAINS_BONUS,
  TITLE_MATCH_WEIGHT,
} from './constants';
import type { PreparedFaq } from './types';

export const scoreFaq = (faq: PreparedFaq, tokens: string[], lowerQuery: string): number => {
  let score = 0;

  tokens.forEach((token) => {
    const titleMatches = faq.titleTokenCounts[token] ?? 0;
    const bodyMatches = faq.bodyTokenCounts[token] ?? 0;
    score += titleMatches * TITLE_MATCH_WEIGHT + bodyMatches * BODY_MATCH_WEIGHT;
  });

  if (faq.lowerBody.includes(lowerQuery)) {
    score += BODY_CONTAINS_BONUS;
  }

  if (faq.lowerTitle.includes(lowerQuery)) {
    score += TITLE_CONTAINS_BONUS;
  }

  return score;
};
