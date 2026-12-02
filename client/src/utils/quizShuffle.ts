import type { QuizQuestion } from '../types';

/**
 * Deterministically shuffles multiple-choice option positions using the question ID,
 * eliminating Option-A bias while keeping Assertion-Reasoning and positional options intact.
 */
export function shuffleQuestionOptions(q: QuizQuestion): QuizQuestion {
  const textLower = q.questionText.toLowerCase();
  const hasCanonicalOptions =
    q.questionType === 'Assertion-Reasoning' ||
    textLower.includes('assertion (a)') ||
    q.options.some((opt) => /all of the above|none of the above|both [a-d] and [a-d]/i.test(opt));

  if (hasCanonicalOptions || q.options.length < 2) {
    return q;
  }

  let seed = 0;
  for (let i = 0; i < q.id.length; i++) {
    seed = (seed * 31 + q.id.charCodeAt(i)) >>> 0;
  }

  const indices = q.options.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  const shuffledOptions = indices.map((origIdx) => q.options[origIdx]);
  const newCorrectIndex = indices.indexOf(q.correctIndex);

  return {
    ...q,
    options: shuffledOptions,
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : q.correctIndex,
  };
}
