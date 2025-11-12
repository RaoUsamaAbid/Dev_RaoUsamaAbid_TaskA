import faqs from '@/data/faqs.json';

import { countTokens, normalize } from './text';
import type { Faq, PreparedFaq } from './types';

export const preparedFaqs: PreparedFaq[] = (faqs as Faq[]).map((faq) => {
  const lowerTitle = faq.title.toLowerCase();
  const lowerBody = faq.body.toLowerCase();
  const titleTokens = normalize(faq.title);
  const bodyTokens = normalize(faq.body);

  return {
    ...faq,
    lowerTitle,
    lowerBody,
    titleTokenCounts: countTokens(titleTokens),
    bodyTokenCounts: countTokens(bodyTokens),
  };
});

export type { Faq };
