import type {
  ClassId,
  QuizScoreRecord,
  RecentlyViewedItem,
  RecommendationFeedbackRecord,
  Subject,
  Topic,
} from '../types';

export interface LearningRecommendation {
  id: string;
  title: string;
  detail: string;
  reason: string;
  href: string;
  button: string;
  kind: 'review' | 'resume' | 'start';
}

interface RecommendationInput {
  classId: ClassId;
  subjects: Subject[];
  quizScores: Record<string, QuizScoreRecord>;
  completedTopicIds: Set<string>;
  recentlyViewed: RecentlyViewedItem[];
  feedback: Record<string, RecommendationFeedbackRecord>;
  now?: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const DISMISS_MS = DAY_MS;

const isDismissed = (
  id: string,
  feedback: Record<string, RecommendationFeedbackRecord>,
  now: number
) => {
  const response = feedback[id];
  return response?.status === 'dismissed' && now - Date.parse(response.date) < DISMISS_MS;
};

const findTopicForConcept = (topics: Topic[], concept?: string) => {
  if (!concept) return undefined;
  const ignored = new Set(['about', 'after', 'along', 'based', 'chapter', 'concept', 'following', 'from', 'into', 'principle', 'theorem', 'this', 'with']);
  const words = concept.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3 && !ignored.has(word));
  return topics
    .map((topic) => ({ topic, title: topic.title.toLowerCase() }))
    .map(({ topic, title }) => ({
      topic,
      score: words.filter((word) => title.includes(word)).length,
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.topic;
};

export const getLearningRecommendation = ({
  classId,
  subjects,
  quizScores,
  completedTopicIds,
  recentlyViewed,
  feedback,
  now = Date.now(),
}: RecommendationInput): LearningRecommendation | null => {
  const chapters = subjects.flatMap((subject) =>
    subject.chapters.map((chapter) => ({ subject, chapter }))
  );

  // Compare only the latest attempt in each chapter so an old low score from a
  // different difficulty tier cannot keep overriding a newer result.
  const latestByChapter = new Map<string, {
    subject: (typeof chapters)[number]['subject'];
    chapter: (typeof chapters)[number]['chapter'];
    result: QuizScoreRecord;
  }>();

  Object.values(quizScores).forEach((result) => {
    const match = chapters.find(({ chapter }) => {
      const quizId = chapter.quizId || `quiz-${chapter.id}`;
      return result.quizId === quizId || result.quizId.startsWith(`${quizId}-`);
    });
    if (!match) return;

    const date = Date.parse(result.date);
    if (!Number.isFinite(date)) return;
    const previous = latestByChapter.get(match.chapter.id);
    if (!previous || date > Date.parse(previous.result.date)) {
      latestByChapter.set(match.chapter.id, { ...match, result });
    }
  });

  const reviewCandidates = [...latestByChapter.values()]
    .map((attempt) => ({
      ...attempt,
      age: now - Date.parse(attempt.result.date),
    }))
    .filter(({ result, age }) => {
      const recentlyStruggled = result.percentage < 70 && age >= 0 && age <= 14 * DAY_MS;
      const reviewDue = result.percentage >= 70 && result.percentage < 85 && age >= 3 * DAY_MS && age <= 30 * DAY_MS;
      return recentlyStruggled || reviewDue;
    })
    .sort((a, b) => {
      const aUrgency = a.result.percentage < 70 ? 0 : 1;
      const bUrgency = b.result.percentage < 70 ? 0 : 1;
      return aUrgency - bUrgency || a.result.percentage - b.result.percentage || b.age - a.age;
    });

  for (const attempt of reviewCandidates) {
    const id = `review:${attempt.chapter.id}:${attempt.result.date}`;
    if (isDismissed(id, feedback, now)) continue;

    const concept = attempt.result.missedConcepts?.[0];
    const reviewTopic = findTopicForConcept(attempt.chapter.topics, concept);
    const struggled = attempt.result.percentage < 70;
    const ageDays = Math.floor(attempt.age / DAY_MS);

    return {
      id,
      title: reviewTopic ? `Review ${reviewTopic.title}` : `Review ${attempt.chapter.title}`,
      detail: `${attempt.subject.name} · ${attempt.result.percentage}% on your latest quiz`,
      reason: concept
        ? `You missed questions about ${concept}${struggled ? ' in your last quiz' : ' and it is due for review'}.`
        : struggled
          ? 'Review this chapter, then try the quiz again.'
          : `It has been ${ageDays} days since this quiz; a quick review can help retain it.`,
      href: reviewTopic
        ? `/learn/${classId}/${attempt.subject.id}/${attempt.chapter.id}/${reviewTopic.id}`
        : `/quiz/${classId}/${attempt.subject.id}/${attempt.chapter.id}`,
      button: reviewTopic ? 'Review concept' : 'Practise chapter',
      kind: 'review',
    };
  }

  const topics = chapters.flatMap(({ subject, chapter }) =>
    chapter.topics.map((topic) => ({ subject, chapter, topic }))
  );
  const latestVisit = recentlyViewed.find((visit) => visit.classId === classId);
  const resume = latestVisit && topics.find(({ subject, chapter, topic }) =>
    topic.id === latestVisit.topicId &&
    subject.id === latestVisit.subjectId &&
    chapter.id === latestVisit.chapterId &&
    !completedTopicIds.has(topic.id)
  );

  if (resume) {
    const id = `resume:${resume.topic.id}`;
    if (!isDismissed(id, feedback, now)) {
      return {
        id,
        title: resume.topic.title,
        detail: `${resume.subject.name} · ${resume.chapter.title}`,
        reason: 'Pick up where you left off.',
        href: `/learn/${classId}/${resume.subject.id}/${resume.chapter.id}/${resume.topic.id}`,
        button: 'Resume lesson',
        kind: 'resume',
      };
    }
  }

  const next = topics.find(({ topic }) =>
    !completedTopicIds.has(topic.id) &&
    !isDismissed(`resume:${topic.id}`, feedback, now) &&
    !isDismissed(`start:${topic.id}`, feedback, now)
  );
  if (!next) return null;

  const id = `start:${next.topic.id}`;

  return {
    id,
    title: next.topic.title,
    detail: `${next.subject.name} · ${next.chapter.title}`,
    reason: 'This is the next unfinished topic in your Class roadmap.',
    href: `/learn/${classId}/${next.subject.id}/${next.chapter.id}/${next.topic.id}`,
    button: 'Start lesson',
    kind: 'start',
  };
};
