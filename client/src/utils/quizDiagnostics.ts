import type { QuizQuestion, Topic } from '../types';

export interface QuizReviewItem {
  question: QuizQuestion;
  selectedAnswerIndex: number;
  topic?: Topic;
  concept: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topicMatch: 'concept' | 'question' | 'none';
}

export interface QuizFocusArea {
  id: string;
  title: string;
  topic?: Topic;
  concepts: string[];
  questionCount: number;
  missedCount: number;
  accuracy: number;
  lostPoints: number;
  impactPercentagePoints: number;
  studyMinutes: number;
  practiceTarget: number;
  missedQuestions: QuizReviewItem[];
}

export interface QuizDifficultyResult {
  difficulty: 'easy' | 'medium' | 'hard';
  questions: number;
  correct: number;
  accuracy: number;
  missed: number;
}

export interface QuizDiagnostics {
  missedQuestions: QuizReviewItem[];
  focusAreas: QuizFocusArea[];
  difficultyResults: QuizDifficultyResult[];
  missedPoints: number;
  neededCorrectToPass: number;
  totalStudyMinutes: number;
  totalPracticeTarget: number;
  primaryPattern: string;
}

const ignoredWords = new Set([
  'about', 'after', 'along', 'based', 'chapter', 'concept', 'following',
  'from', 'into', 'principle', 'theorem', 'this', 'with', 'which', 'when',
  'what', 'that', 'find', 'given', 'following', 'statement',
]);

export const matchTopicForQuestion = (question: QuizQuestion, topics: Topic[]) => {
  if (!topics.length) return undefined;
  const keyConcept = question.keyConcept?.toLowerCase().trim();
  if (keyConcept) {
    const conceptWords = keyConcept.split(/[^a-z0-9]+/).filter((word) => word.length > 3 && !ignoredWords.has(word));
    const matches = topics
      .map((topic) => ({
        topic,
        score: conceptWords.filter((word) => topic.title.toLowerCase().includes(word)).length,
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score);
    if (matches[0]) return { topic: matches[0].topic, matchType: 'concept' as const };
  }

  const questionWords = new Set(
    question.questionText.toLowerCase().split(/[^a-z0-9]+/)
      .filter((word) => word.length > 3 && !ignoredWords.has(word))
  );
  const inferred = topics
    .map((topic) => ({
      topic,
      overlap: topic.title.toLowerCase().split(/[^a-z0-9]+/)
        .filter((word) => questionWords.has(word) && !ignoredWords.has(word)).length,
    }))
    .filter(({ overlap }) => overlap >= (keyConcept ? 1 : 2))
    .sort((a, b) => b.overlap - a.overlap)[0]?.topic;
  return inferred ? { topic: inferred, matchType: 'question' as const } : undefined;
};

export const findTopicForQuestion = (question: QuizQuestion, topics: Topic[]) =>
  matchTopicForQuestion(question, topics)?.topic;

export const analyzeQuizPerformance = (
  questions: QuizQuestion[],
  selectedAnswers: Record<number, number>,
  topics: Topic[],
  passBenchmark: number,
  score: number
): QuizDiagnostics => {
  const grouped = new Map<string, {
    title: string;
    topic?: Topic;
    concepts: Set<string>;
    questions: number;
    missedQuestions: QuizReviewItem[];
  }>();
  const missedQuestions: QuizReviewItem[] = [];
  const difficultyResults = (['easy', 'medium', 'hard'] as const).map((difficulty) => {
    const tierQuestions = questions.filter((question) => (question.difficulty || 'medium') === difficulty);
    const correct = tierQuestions.filter((question) => {
      const index = questions.indexOf(question);
      return selectedAnswers[index] === question.correctIndex;
    }).length;
    return {
      difficulty,
      questions: tierQuestions.length,
      correct,
      accuracy: tierQuestions.length ? Math.round((correct / tierQuestions.length) * 100) : 0,
      missed: tierQuestions.length - correct,
    };
  }).filter((result) => result.questions > 0);

  questions.forEach((question, index) => {
    const topicMatch = matchTopicForQuestion(question, topics);
    const topic = topicMatch?.topic;
    const concept = question.keyConcept?.trim() || topic?.title || 'Chapter-level question';
    const groupId = topic ? `topic:${topic.id}` : `concept:${concept.toLowerCase()}`;
    const group = grouped.get(groupId) || {
      title: topic?.title || concept,
      topic,
      concepts: new Set<string>(),
      questions: 0,
      missedQuestions: [],
    };
    group.questions += 1;
    if (concept !== group.title) group.concepts.add(concept);

    if (selectedAnswers[index] !== question.correctIndex) {
      const miss: QuizReviewItem = {
        question,
        selectedAnswerIndex: selectedAnswers[index],
        topic,
        concept,
        difficulty: question.difficulty || 'medium',
        topicMatch: topicMatch?.matchType || 'none',
      };
      group.missedQuestions.push(miss);
      missedQuestions.push(miss);
    }
    grouped.set(groupId, group);
  });

  const focusAreas = [...grouped.entries()]
    .map(([id, group]) => {
      const missedCount = group.missedQuestions.length;
      const studyMinutes = missedCount
        ? Math.min(25, 10 + (missedCount - 1) * 5 + (group.missedQuestions.some((miss) => miss.difficulty === 'easy') ? 5 : 0))
        : 0;
      return {
        id,
        title: group.title,
        topic: group.topic,
        concepts: [...group.concepts],
        questionCount: group.questions,
        missedCount,
        accuracy: group.questions ? Math.round(((group.questions - missedCount) / group.questions) * 100) : 0,
        lostPoints: missedCount,
        impactPercentagePoints: questions.length ? Math.round((missedCount / questions.length) * 100) : 0,
        studyMinutes,
        practiceTarget: missedCount ? Math.min(10, Math.max(4, missedCount * 2)) : 0,
        missedQuestions: group.missedQuestions,
      };
    })
    .filter((area) => area.missedCount > 0)
    .sort((a, b) => b.lostPoints - a.lostPoints || a.accuracy - b.accuracy);

  const easyMisses = difficultyResults.find((result) => result.difficulty === 'easy')?.missed || 0;
  const mediumHardMisses = difficultyResults
    .filter((result) => result.difficulty !== 'easy')
    .reduce((total, result) => total + result.missed, 0);
  const primaryPattern = easyMisses > 0
    ? 'Foundational recall is costing marks. Rebuild definitions and core methods before moving to harder problems.'
    : mediumHardMisses > 0
      ? 'Core recall is holding; the missed marks are in applying ideas to multi-step or less familiar questions.'
      : 'No missed answers in this attempt. Keep accuracy stable with a short delayed review.';
  let neededCorrectToPass = 0;
  while (
    questions.length > 0 &&
    score + neededCorrectToPass <= questions.length &&
    Math.round(((score + neededCorrectToPass) / questions.length) * 100) < passBenchmark
  ) {
    neededCorrectToPass += 1;
  }
  const totalStudyMinutes = focusAreas.reduce((total, area) => total + area.studyMinutes, 0);
  const totalPracticeTarget = focusAreas.reduce((total, area) => total + area.practiceTarget, 0);

  return {
    missedQuestions,
    focusAreas,
    difficultyResults,
    missedPoints: missedQuestions.length,
    neededCorrectToPass,
    totalStudyMinutes,
    totalPracticeTarget,
    primaryPattern,
  };
};
