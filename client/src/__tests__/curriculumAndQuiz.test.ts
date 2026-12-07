import test from 'node:test';
import assert from 'node:assert/strict';

import { CURRICULUM_DATA } from '../data/curriculumData.ts';
import { QUIZZES_DATA, getQuizForChapter } from '../data/quizzesData.ts';
import {
  EXAM_PAPERS,
  getPaperQuiz,
  getPredictableQuizForSubject,
} from '../data/boardExamData.ts';
import { getSubjectBooks } from '../data/subjectBooksData.ts';
import { shuffleQuestionOptions } from '../utils/quizShuffle.ts';
import { analyzeQuizPerformance, findTopicForQuestion } from '../utils/quizDiagnostics.ts';
import { searchVidyaPath } from '../utils/globalSearch.ts';
import { generateDayWiseRoutine } from '../utils/studyPlannerEngine.ts';
import {
  EMPTY_STUDY_STREAK,
  applyStudyActivity,
  getEffectiveStreak,
} from '../utils/studyStreak.ts';
import { reconcileRemoteProgress } from '../utils/progressSync.ts';
import type { ClassId, QuizQuestion, Topic } from '../types/index.ts';

test('shuffleQuestionOptions preserves correct answer and removes Option-A bias', () => {
  const answers = new Set<number>();
  for (let i = 0; i < 20; i++) {
    const q: QuizQuestion = {
      id: `sample-q-${i}`,
      questionText: `Sample math question ${i}`,
      options: ['Correct value', 'Wrong 1', 'Wrong 2', 'Wrong 3'],
      correctIndex: 0,
      explanation: 'Explanation',
    };
    const shuffled = shuffleQuestionOptions(q);
    assert.equal(shuffled.options[shuffled.correctIndex], 'Correct value');
    answers.add(shuffled.correctIndex);
  }
  assert.ok(answers.size >= 3, 'Shuffled answers should distribute across multiple indices');
});

test('shuffleQuestionOptions keeps Assertion-Reasoning canonical option order intact', () => {
  const ar: QuizQuestion = {
    id: 'ar-1',
    questionText: 'Assertion (A): ... Reason (R): ...',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true',
    ],
    correctIndex: 0,
    explanation: 'Cause and effect',
    questionType: 'Assertion-Reasoning',
  };
  const out = shuffleQuestionOptions(ar);
  assert.deepEqual(out.options, ar.options);
  assert.equal(out.correctIndex, 0);
});

test('every subject across Classes 8-12 has books with official NCERT links where applicable', () => {
  const grades: ClassId[] = ['8', '9', '10', '11', '12'];
  for (const grade of grades) {
    const subjects = CURRICULUM_DATA[grade];
    assert.ok(subjects && subjects.length >= 4, `Class ${grade} should have subjects`);
    for (const sub of subjects) {
      const books = getSubjectBooks(grade, sub.id);
      assert.ok(books.length >= 4, `Class ${grade} ${sub.id} should have >=4 books`);
      const coreBook = books.find((b) => b.category === 'Core Textbook');
      assert.ok(coreBook?.officialUrl?.includes('ncert.nic.in'), `Core book should have NCERT URL`);
    }
  }
});

test('all PYQ & Mock papers and Predictable quizzes contain real subject questions with valid indices', () => {
  assert.ok(EXAM_PAPERS.length >= 30, 'Should include PYQ and Mock papers across Classes 8-12');
  for (const paper of EXAM_PAPERS) {
    const quiz = getPaperQuiz(paper.id);
    assert.ok(quiz, `Paper quiz missing for ${paper.id}`);
    assert.ok(quiz.questions.length >= 4, `Paper ${paper.id} should have questions`);
    for (const q of quiz.questions) {
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
      assert.ok(!q.questionText.includes('50–20–30 assessment pattern'), 'No generic pattern filler');
    }
  }

  const pred = getPredictableQuizForSubject('10', 'mathematics');
  assert.ok(pred.questions.length >= 5);
  assert.equal(pred.quizCategory, 'predictable');
});

test('chapter quizzes contain no generic meta-filler questions', () => {
  const class9Eng = CURRICULUM_DATA['9'].find((s) => s.id === 'english');
  assert.ok(class9Eng);
  const ch1 = class9Eng.chapters[0];
  const quiz = QUIZZES_DATA[ch1.quizId || ''] || getQuizForChapter(ch1, class9Eng, '9');
  assert.ok(quiz.questions.length >= 4);
  for (const q of quiz.questions) {
    assert.ok(
      !q.questionText.includes('What is the primary learning objective'),
      'Should not contain legacy meta-question',
    );
    assert.ok(
      !q.questionText.includes('reviewing the chapter summary'),
      'Should not contain legacy meta-filler',
    );
  }
});

test('analyzeQuizPerformance maps missed questions to exact topics and calculates pass gap', () => {
  const topics: Topic[] = [
    {
      id: 'top-trig',
      topicNumber: 1,
      title: 'Trigonometric Identities',
      duration: '15m',
      description: 'Identities',
      videoUrl: 'https://example.com',
      objectives: ['Use sin²θ + cos²θ = 1'],
      studyNotes: [{ sectionTitle: 'Pythagorean Identity', content: ['sin²θ + cos²θ = 1'] }],
    },
    {
      id: 'top-alg',
      topicNumber: 2,
      title: 'Quadratic Formula',
      duration: '15m',
      description: 'Roots',
      videoUrl: 'https://example.com',
      objectives: ['Compute discriminant'],
      studyNotes: [{ sectionTitle: 'Discriminant', content: ['b² - 4ac'] }],
    },
  ];
  const questions: QuizQuestion[] = [
    {
      id: 'q1',
      questionText: 'Simplify sin²θ + cos²θ',
      options: ['1', '0', '2', '-1'],
      correctIndex: 0,
      explanation: 'Identity',
      keyConcept: 'Trigonometric Identities',
      difficulty: 'easy',
    },
    {
      id: 'q2',
      questionText: 'Find discriminant of x² - 4x + 4 = 0',
      options: ['0', '4', '8', '16'],
      correctIndex: 0,
      explanation: '16 - 16 = 0',
      keyConcept: 'Quadratic Formula',
      difficulty: 'medium',
    },
  ];

  const matched = findTopicForQuestion(questions[0], topics);
  assert.equal(matched?.id, 'top-trig');

  const diag = analyzeQuizPerformance(questions, { 0: 1, 1: 0 }, topics, 70, 1);
  assert.equal(diag.missedPoints, 1);
  assert.equal(diag.focusAreas.length, 1);
  assert.equal(diag.focusAreas[0].topic?.id, 'top-trig');
  assert.equal(diag.neededCorrectToPass, 1);
});

test('searchVidyaPath finds books, chapters, topics, and papers across classes', () => {
  const bookHits = searchVidyaPath('R.D. Sharma', '10');
  assert.ok(bookHits.some((r) => r.kind === 'Book'));

  const paperHits = searchVidyaPath('PYQ 2024', '10');
  assert.ok(paperHits.some((r) => r.kind === 'Paper'));

  const topicHits = searchVidyaPath('Trigonometry', '10');
  assert.ok(topicHits.length > 0);
});

test('generateDayWiseRoutine prioritizes weak subjects, matched weak topics, and daily minutes', () => {
  const subjects = CURRICULUM_DATA['10'];
  const nowMs = Date.UTC(2026, 11, 2, 12, 0, 0);
  const analysis = generateDayWiseRoutine({
    classId: '10',
    subjects,
    studyPlan: {
      examDate: '2026-12-12',
      dailyMinutes: 90,
      weakSubjects: ['mathematics'],
      weakTopicsNote: 'Trigonometry',
      targetGoal: 'boards-90',
      preferredFocus: 'practice-heavy',
      studyDaysPerWeek: 6,
    },
    completedTopicIds: new Set(),
    quizScores: {
      'quiz-10-science-1': {
        quizId: 'quiz-10-science-1',
        score: 4,
        total: 10,
        percentage: 40,
        date: new Date(nowMs).toISOString(),
        missedConcepts: ['Chemical Reactions'],
      },
    },
    reviewItems: {},
    nowMs,
  });

  assert.equal(analysis.days.length, 7);
  assert.ok(analysis.effectiveWeakSubjects.includes('mathematics'));
  assert.ok(analysis.autoWeakSubjects.includes('science'));
  assert.ok(analysis.matchedWeakTopics.some((m) => m.chapter.title.toLowerCase().includes('trigonometry')));

  // Active study days (Days 1-6) should sum exactly to 90 minutes, Day 7 is light buffer
  for (let i = 0; i < 6; i++) {
    assert.equal(analysis.days[i].isLightDay, false);
    assert.equal(analysis.days[i].totalMinutes, 90);
  }
  assert.equal(analysis.days[6].isLightDay, true);
});

test('applyStudyActivity and getEffectiveStreak handle consecutive days, same-day idempotency, and gaps', () => {
  let streak = applyStudyActivity(EMPTY_STUDY_STREAK, '2026-12-01');
  assert.equal(streak.currentStreak, 1);
  assert.equal(streak.longestStreak, 1);

  // Same-day repeat should not double-count
  streak = applyStudyActivity(streak, '2026-12-01');
  assert.equal(streak.currentStreak, 1);

  // Consecutive next day increments streak
  streak = applyStudyActivity(streak, '2026-12-02');
  assert.equal(streak.currentStreak, 2);
  assert.equal(streak.longestStreak, 2);

  // Live view on 2026-12-03 (1 day later, still alive) vs 2026-12-05 (missed >1 day, resets current)
  const aliveView = getEffectiveStreak(streak, '2026-12-03');
  assert.equal(aliveView.currentStreak, 2);
  assert.equal(aliveView.isActiveToday, false);
  assert.equal(aliveView.last7Days.length, 7);

  const expiredView = getEffectiveStreak(streak, '2026-12-05');
  assert.equal(expiredView.currentStreak, 0);
  assert.equal(expiredView.longestStreak, 2);
});

test('all 384 chapters and 399 topics across Classes 8-12 have complete authored text-only pedagogy without generic templates', () => {
  const forbiddenPhrases = [
    'serves as an essential milestone',
    'Do not move on until you can explain',
    'Start by defining the idea, identify the information a question gives you',
    'Use a textbook example to explain',
    'Use the worked examples in your class text for the exact values',
    'Show a small worked example using numbers or expressions from your exercise',
    ': Core Ideas',
  ];

  const grades: ClassId[] = ['8', '9', '10', '11', '12'];
  let totalChapters = 0;
  let totalTopics = 0;

  for (const grade of grades) {
    const subjects = CURRICULUM_DATA[grade];
    assert.ok(subjects && subjects.length >= 4, `Class ${grade} should exist`);

    for (const subject of subjects) {
      const seenChapterIds = new Set<string>();
      const seenTopicIds = new Set<string>();

      for (const chapter of subject.chapters) {
        totalChapters++;
        assert.ok(!seenChapterIds.has(chapter.id), `Duplicate chapter id ${chapter.id}`);
        seenChapterIds.add(chapter.id);
        assert.ok(chapter.topics.length >= 1, `Chapter ${chapter.id} has no topics`);

        for (const topic of chapter.topics) {
          totalTopics++;
          assert.ok(!seenTopicIds.has(topic.id), `Duplicate topic id ${topic.id} in ${grade} ${subject.id}`);
          seenTopicIds.add(topic.id);

          assert.ok(topic.objectives.length >= 2, `${topic.id} missing objectives`);
          assert.ok(topic.prerequisites && topic.prerequisites.length >= 1, `${topic.id} missing prerequisites`);
          assert.ok(topic.studyNotes.length >= 1, `${topic.id} missing studyNotes`);
          for (const sec of topic.studyNotes) {
            assert.ok(sec.sectionTitle.trim().length > 0, `${topic.id} has empty sectionTitle`);
            assert.ok(sec.content.length >= 1, `${topic.id} has empty studyNote content`);
          }
          assert.ok(topic.workedExamples && topic.workedExamples.length >= 1, `${topic.id} missing workedExamples`);
          for (const ex of topic.workedExamples) {
            assert.ok(ex.steps.length >= 1, `${topic.id} workedExample missing steps`);
            assert.ok(ex.answerCheck.trim().length > 0, `${topic.id} workedExample missing answerCheck`);
          }
          assert.ok(topic.commonMistakes && topic.commonMistakes.length >= 1, `${topic.id} missing commonMistakes`);
          assert.ok(topic.practiceQuestions && topic.practiceQuestions.length >= 2, `${topic.id} missing practiceQuestions`);
          for (const pq of topic.practiceQuestions) {
            assert.ok(pq.question.trim().length > 0, `${topic.id} practiceQuestion empty`);
            assert.ok(pq.hint.trim().length > 0, `${topic.id} practiceQuestion missing hint`);
            assert.ok(pq.solution.trim().length > 0, `${topic.id} practiceQuestion missing solution`);
          }
          assert.ok(topic.recap && topic.recap.length >= 1, `${topic.id} missing recap`);

          const serialized = JSON.stringify({
            title: topic.title,
            objectives: topic.objectives,
            studyNotes: topic.studyNotes,
            practiceQuestions: topic.practiceQuestions,
          });
          for (const phrase of forbiddenPhrases) {
            assert.ok(
              !serialized.includes(phrase),
              `Generic template phrase "${phrase}" found in ${topic.id}`,
            );
          }
        }
      }
    }
  }

  assert.equal(totalChapters, 384);
  assert.equal(totalTopics, 399);
});

test('all 384 chapters resolve to valid quizzes without anchor meta-questions', () => {
  const grades: ClassId[] = ['8', '9', '10', '11', '12'];
  for (const grade of grades) {
    for (const subject of CURRICULUM_DATA[grade]) {
      for (const chapter of subject.chapters) {
        const quiz = getQuizForChapter(chapter, subject, grade);
        assert.ok(quiz.questions.length >= 4, `${chapter.id} quiz ${quiz.id} has < 4 questions (${quiz.questions.length})`);
        for (const q of quiz.questions) {
          assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, `Invalid correctIndex in ${quiz.id}`);
          assert.ok(!q.id.includes('anchor-'), `Legacy anchor filler ${q.id} in ${quiz.id}`);
          assert.ok(!q.questionText.includes('accurately captures the chapter focus'), `Meta-filler in ${quiz.id}`);
          assert.ok(!q.questionText.includes('Which triad of core concepts defines'), `Meta-filler in ${quiz.id}`);
        }
      }
    }
  }
});

test('reconcileRemoteProgress syncs across devices cleanly including uncompletes, resets, and offline edits', () => {
  const emptyLocal = {
    completedTopics: [],
    activeClass: '10' as ClassId,
    quizScores: {},
    recentlyViewed: [],
    recommendationFeedback: {},
    reviewItems: {},
    studyPlan: { examDate: '', dailyMinutes: 60 },
    studyStreak: EMPTY_STUDY_STREAK,
    learningMode: 'video' as const,
    checkedObjectives: {},
    updatedAt: '2026-12-07T10:00:00.000Z',
  };

  // 1. Fresh Device B login loads all remote state including text learningMode & checked objectives
  const freshLogin = reconcileRemoteProgress({
    local: emptyLocal,
    remote: {
      completedTopics: ['top-10-math-1-1'],
      activeClass: '11',
      learningMode: 'text',
      checkedObjectives: { 'top-10-math-1-1': { 0: true } },
      quizScores: {
        'quiz-1': { quizId: 'quiz-1', score: 8, total: 10, percentage: 80, date: '2026-12-07T12:00:00.000Z' },
      },
      updatedAt: '2026-12-07T12:00:00.000Z',
    },
    localDirtyAtMs: 0,
    sameAccountCached: false,
  });
  assert.equal(freshLogin.shouldPushToServer, false);
  assert.deepEqual(freshLogin.next.completedTopics, ['top-10-math-1-1']);
  assert.equal(freshLogin.next.activeClass, '11');
  assert.equal(freshLogin.next.learningMode, 'text');
  assert.equal(freshLogin.next.checkedObjectives['top-10-math-1-1']?.[0], true);

  // 2. Remote uncomplete / reset on Device B does NOT get overwritten by stale Device A local cache
  const afterRemoteReset = reconcileRemoteProgress({
    local: {
      ...emptyLocal,
      completedTopics: ['top-10-math-1-1', 'top-10-sci-1-1'],
    },
    remote: {
      completedTopics: [],
      quizScores: {},
      updatedAt: '2026-12-07T14:00:00.000Z',
    },
    localDirtyAtMs: 0,
    sameAccountCached: true,
  });
  assert.equal(afterRemoteReset.shouldPushToServer, false);
  assert.deepEqual(afterRemoteReset.next.completedTopics, []);

  // 3. Offline local edit on Device A (newer dirty timestamp) merges and flags push to server
  const offlineDirty = reconcileRemoteProgress({
    local: {
      ...emptyLocal,
      completedTopics: ['top-10-sci-1-2'],
      learningMode: 'text',
    },
    remote: {
      completedTopics: ['top-10-math-1-1'],
      updatedAt: '2026-12-07T12:00:00.000Z',
    },
    localDirtyAtMs: Date.parse('2026-12-07T15:00:00.000Z'),
    sameAccountCached: true,
  });
  assert.equal(offlineDirty.shouldPushToServer, true);
  assert.deepEqual(offlineDirty.next.completedTopics.sort(), ['top-10-math-1-1', 'top-10-sci-1-2']);
});
