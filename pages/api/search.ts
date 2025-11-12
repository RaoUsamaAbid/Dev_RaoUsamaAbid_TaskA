import type { NextApiRequest, NextApiResponse } from 'next';

import { MAX_RESULTS } from '@/lib/search/constants';
import { preparedFaqs } from '@/lib/search/data';
import { buildSnippet } from '@/lib/search/snippet';
import { scoreFaq } from '@/lib/search/score';
import { buildSummary } from '@/lib/search/summary';
import { normalize } from '@/lib/search/text';
import type { PreparedFaq, SearchResponse } from '@/lib/search/types';

type RankedFaq = {
  faq: PreparedFaq;
  score: number;
};

const handler = (req: NextApiRequest, res: NextApiResponse<SearchResponse | { message: string }>) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { query } = req.body as { query?: unknown };

  if (typeof query !== 'string') {
    return res.status(400).json({ message: 'Query must be a string.' });
  }

  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return res.status(400).json({ message: 'Query cannot be empty.' });
  }

  const lowerQuery = trimmedQuery.toLowerCase();
  const tokens = normalize(trimmedQuery);

  const rankedFaqs: RankedFaq[] = preparedFaqs
    .map((faq) => ({
      faq,
      score: scoreFaq(faq, tokens, lowerQuery),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.faq.title.localeCompare(b.faq.title))
    .slice(0, MAX_RESULTS);

  const results = rankedFaqs.map(({ faq }) => ({
    id: faq.id,
    title: faq.title,
    snippet: buildSnippet(faq, tokens),
  }));

  if (results.length === 0) {
    return res.status(200).json({
      results: [],
      message: 'No matches found. Try refining your search terms.',
    });
  }

  const topFaqs = rankedFaqs.map(({ faq }) => faq);
  const summary = buildSummary(topFaqs);
  const sources = topFaqs.map((faq) => faq.id);

  return res.status(200).json({
    results,
    summary,
    sources,
    message: `Found ${results.length} match${results.length === 1 ? '' : 'es'}.`,
  });
};

export default handler;
