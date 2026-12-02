import type {
  Chapter,
  ClassId,
  QuizScoreRecord,
  SpacedReviewItem,
  StudyFocusStyle,
  StudyPlanSettings,
  StudyTargetGoal,
  Subject,
  Topic,
} from '../types';
import { getExamPapersForClass, PREDICTABLE_TOPICS } from '../data/boardExamData';

export interface RoutineBlock {
  id: string;
  label: string;
  blockType: 'review' | 'learn' | 'practice' | 'pyq' | 'recap';
  minutes: number;
  subjectId?: string;
  subjectName?: string;
  chapterTitle?: string;
  detail: string;
  href?: string;
  isWeakPriority?: boolean;
}

export interface DayRoutine {
  dayIndex: number;
  dayKey: string;
  dateLabel: string;
  focusTitle: string;
  isLightDay: boolean;
  totalMinutes: number;
  subjectTags: string[];
  blocks: RoutineBlock[];
}

export interface SubjectAllocation {
  subjectId: string;
  subjectName: string;
  minutes: number;
  sharePercent: number;
  isWeak: boolean;
  isAutoFlagged: boolean;
  completionPercent: number;
}

export interface StudyPlanAnalysis {
  daysLeft: number | null;
  phaseLabel: string;
  phaseNote: string;
  autoWeakSubjects: string[];
  effectiveWeakSubjects: string[];
  matchedWeakTopics: Array<{
    subjectId: string;
    subjectName: string;
    chapter: Chapter;
    topic?: Topic;
    reason: string;
  }>;
  suggestedTopics: string[];
  subjectAllocations: SubjectAllocation[];
  days: DayRoutine[];
}

interface BuildRoutineInput {
  classId: ClassId;
  subjects: Subject[];
  studyPlan: StudyPlanSettings;
  completedTopicIds: Set<string>;
  quizScores: Record<string, QuizScoreRecord>;
  reviewItems: Record<string, SpacedReviewItem>;
  nowMs: number;
}

function formatDayDate(baseMs: number, offsetDays: number): { dayKey: string; dateLabel: string } {
  const d = new Date(baseMs + offsetDays * 86_400_000);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const dayKey = `${yyyy}-${mm}-${dd}`;
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
  const monthDay = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const dateLabel =
    offsetDays === 0
      ? `Today (${weekday})`
      : offsetDays === 1
      ? `Tomorrow (${weekday})`
      : `Day ${offsetDays + 1} • ${weekday}, ${monthDay}`;
  return { dayKey, dateLabel };
}

function pickNextTopicForChapter(chapter: Chapter, completedTopicIds: Set<string>): Topic | undefined {
  return chapter.topics.find((t) => !completedTopicIds.has(t.id)) || chapter.topics[0];
}

function findSubjectForQuizId(quizId: string, subjects: Subject[]): Subject | undefined {
  const lower = quizId.toLowerCase();
  for (const sub of subjects) {
    const subPrefix = sub.id.slice(0, 4);
    if (lower.includes(`-${sub.id}-`) || lower.includes(`-${subPrefix}-`) || lower.endsWith(`-${sub.id}`)) {
      return sub;
    }
    const chMatch = sub.chapters.some(
      (ch) => ch.quizId === quizId || quizId.includes(ch.id),
    );
    if (chMatch) return sub;
  }
  return undefined;
}

export function generateDayWiseRoutine(input: BuildRoutineInput): StudyPlanAnalysis {
  const {
    classId,
    subjects,
    studyPlan,
    completedTopicIds,
    quizScores,
    reviewItems,
    nowMs,
  } = input;

  const dailyMinutes = Math.min(240, Math.max(15, Math.round(studyPlan.dailyMinutes || 60)));
  const studyDaysPerWeek = Math.min(7, Math.max(3, studyPlan.studyDaysPerWeek || 6));
  const targetGoal: StudyTargetGoal = studyPlan.targetGoal || 'boards-90';
  const preferredFocus: StudyFocusStyle = studyPlan.preferredFocus || 'balanced';
  const userWeakSubjects = new Set(studyPlan.weakSubjects || []);

  const daysLeft = studyPlan.examDate
    ? Math.max(0, Math.ceil((new Date(`${studyPlan.examDate}T23:59:59`).getTime() - nowMs) / 86_400_000))
    : null;

  const phaseLabel =
    daysLeft !== null && daysLeft <= 14
      ? 'Final Mock & Weakness Sprint'
      : daysLeft !== null && daysLeft <= 45
      ? 'Board Readiness & PYQ Phase'
      : 'Concept Mastery & Practice Build';

  const phaseNote =
    daysLeft !== null && daysLeft <= 14
      ? `${daysLeft} days left — prioritizing weak topics, spaced review, and timed PYQ/Mock drills.`
      : daysLeft !== null && daysLeft <= 45
      ? `${daysLeft} days left — balancing weak-subject chapters with CBSE predictable questions and mocks.`
      : 'Building core concepts in weak subjects first while locking in weekly revision and quizzes.';

  // 1. Auto-detect weak subjects & missed concepts from quizScores + due reviews
  const subjectScoreTotals = new Map<string, { sum: number; count: number; missed: string[] }>();
  const allMissedConcepts: string[] = [];

  for (const [qId, rec] of Object.entries(quizScores)) {
    const matchedSub = findSubjectForQuizId(qId, subjects);
    if (rec.missedConcepts?.length) {
      allMissedConcepts.push(...rec.missedConcepts);
    }
    if (!matchedSub) continue;
    const prev = subjectScoreTotals.get(matchedSub.id) || { sum: 0, count: 0, missed: [] };
    prev.sum += rec.percentage;
    prev.count += 1;
    if (rec.missedConcepts?.length) prev.missed.push(...rec.missedConcepts);
    subjectScoreTotals.set(matchedSub.id, prev);
  }

  const autoWeakSet = new Set<string>();
  for (const sub of subjects) {
    const stat = subjectScoreTotals.get(sub.id);
    if (stat && stat.count > 0 && stat.sum / stat.count < 70) {
      autoWeakSet.add(sub.id);
    }
  }

  const effectiveWeakSet = new Set<string>([...userWeakSubjects, ...autoWeakSet]);

  // 2. Match explicit weak topic keywords + missed concepts to real chapters/topics
  const weakTokens = (studyPlan.weakTopicsNote || '')
    .split(/[,;\n]+/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length >= 2);

  const missedTokens = allMissedConcepts
    .map((c) => c.split('•')[0].trim().toLowerCase())
    .filter((c) => c.length >= 3);

  const matchedWeakTopics: StudyPlanAnalysis['matchedWeakTopics'] = [];

  for (const sub of subjects) {
    for (const ch of sub.chapters) {
      const chText = `${ch.title} ${ch.description} ${ch.topics.map((t) => t.title).join(' ')}`.toLowerCase();
      const hitUser = weakTokens.find((tok) => chText.includes(tok));
      const hitMissed = missedTokens.find((tok) => chText.includes(tok));

      if (hitUser || hitMissed) {
        matchedWeakTopics.push({
          subjectId: sub.id,
          subjectName: sub.name,
          chapter: ch,
          topic: pickNextTopicForChapter(ch, completedTopicIds),
          reason: hitUser ? `Matched "${hitUser}"` : 'Missed in recent quiz',
        });
      }
    }
  }

  // Suggest predictable / missed topics as clickable helper chips
  const suggestedSet = new Set<string>();
  for (const m of allMissedConcepts.slice(0, 4)) {
    const clean = m.split('•')[0].trim();
    if (clean) suggestedSet.add(clean);
  }
  for (const sub of subjects) {
    const pred = PREDICTABLE_TOPICS[classId]?.[sub.id] || [];
    for (const p of pred.slice(0, 2)) {
      suggestedSet.add(p.chapter);
    }
  }
  const suggestedTopics = [...suggestedSet].slice(0, 8);

  // 3. Build weighted subject rotation queue (weak subjects get 2 slots, others 1 slot)
  const subjectQueue: Subject[] = [];
  const weakSubs = subjects.filter((s) => effectiveWeakSet.has(s.id));
  const otherSubs = subjects.filter((s) => !effectiveWeakSet.has(s.id));

  for (const ws of weakSubs) {
    subjectQueue.push(ws, ws);
  }
  for (const os of otherSubs) {
    subjectQueue.push(os);
  }
  if (subjectQueue.length === 0 && subjects.length > 0) {
    subjectQueue.push(...subjects);
  }

  // Track next unfinished chapter per subject so days progress sequentially
  const subjectChapterCursor = new Map<string, number>();
  for (const sub of subjects) {
    const firstIncompleteIdx = sub.chapters.findIndex((ch) =>
      ch.topics.some((t) => !completedTopicIds.has(t.id)),
    );
    subjectChapterCursor.set(sub.id, firstIncompleteIdx >= 0 ? firstIncompleteIdx : 0);
  }

  const dueReviewCount = Object.values(reviewItems).filter(
    (item) => Date.parse(item.dueAt) <= nowMs,
  ).length;

  const subjectMinutesMap = new Map<string, number>();
  for (const sub of subjects) subjectMinutesMap.set(sub.id, 0);

  const days: DayRoutine[] = [];
  let weakMatchCursor = 0;
  let queueCursor = 0;

  for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
    const { dayKey, dateLabel } = formatDayDate(nowMs, dayIdx);
    const isLightDay = dayIdx >= studyDaysPerWeek;

    if (isLightDay) {
      const lightMinutes = Math.min(30, Math.round(dailyMinutes * 0.4));
      const reviewBlockMin = Math.max(10, Math.round(lightMinutes * 0.6));
      const recapMin = Math.max(5, lightMinutes - reviewBlockMin);
      days.push({
        dayIndex: dayIdx,
        dayKey,
        dateLabel,
        focusTitle: 'Light Buffer & Active Recall',
        isLightDay: true,
        totalMinutes: reviewBlockMin + recapMin,
        subjectTags: ['Revision Buffer'],
        blocks: [
          {
            id: `d-${dayIdx}-light-1`,
            label: 'Light Spaced Recall',
            blockType: 'review',
            minutes: reviewBlockMin,
            detail:
              dueReviewCount > 0
                ? `Clear pending error-notebook questions (${dueReviewCount} due) at a relaxed pace.`
                : 'Skim summary notes and key formulas from earlier days in the week.',
            href: '/dashboard',
          },
          {
            id: `d-${dayIdx}-light-2`,
            label: 'Rest & Next-Week Check',
            blockType: 'recap',
            minutes: recapMin,
            detail: 'Update weak topics for next week or take a break to prevent burnout.',
          },
        ],
      });
      continue;
    }

    // Active study day: allocate exact dailyMinutes across 4 structured blocks
    const isNearExam = daysLeft !== null && daysLeft <= 21;
    const isPyqDay =
      dayIdx === 4 ||
      dayIdx === 6 ||
      (targetGoal === 'boards-90' && (dayIdx === 2 || dayIdx === 5)) ||
      (isNearExam && dayIdx % 2 === 1);

    const reviewPct =
      preferredFocus === 'revision-heavy' ? 0.25 : dueReviewCount > 0 ? 0.18 : 0.12;
    const recapPct = 0.08;
    const practicePct =
      preferredFocus === 'practice-heavy' ? 0.42 : isPyqDay ? 0.36 : 0.28;

    const reviewMin = Math.max(5, Math.round((dailyMinutes * reviewPct) / 5) * 5);
    const recapMin = Math.max(5, Math.round((dailyMinutes * recapPct) / 5) * 5);
    const practiceMin = Math.max(10, Math.round((dailyMinutes * practicePct) / 5) * 5);
    const coreMin = Math.max(10, dailyMinutes - reviewMin - recapMin - practiceMin);

    // Pick primary subject (prioritizing matched weak chapters on Days 1..N)
    let primarySubject: Subject | undefined;
    let primaryChapter: Chapter | undefined;
    let primaryTopic: Topic | undefined;
    let primaryReason = '';

    if (weakMatchCursor < matchedWeakTopics.length) {
      const m = matchedWeakTopics[weakMatchCursor];
      weakMatchCursor += 1;
      primarySubject = subjects.find((s) => s.id === m.subjectId);
      primaryChapter = m.chapter;
      primaryTopic = m.topic;
      primaryReason = m.reason;
    } else if (subjectQueue.length > 0) {
      primarySubject = subjectQueue[queueCursor % subjectQueue.length];
      queueCursor += 1;
      if (primarySubject && primarySubject.chapters.length > 0) {
        const idx = subjectChapterCursor.get(primarySubject.id) || 0;
        primaryChapter = primarySubject.chapters[idx % primarySubject.chapters.length];
        subjectChapterCursor.set(primarySubject.id, idx + 1);
        primaryTopic = pickNextTopicForChapter(primaryChapter, completedTopicIds);
        primaryReason = effectiveWeakSet.has(primarySubject.id)
          ? 'Weak subject priority'
          : 'Syllabus progression';
      }
    }

    // Pick secondary practice subject (distinct from primary when possible)
    const secondarySubject =
      subjectQueue.length > 1
        ? subjectQueue[(queueCursor + (weakSubs.length > 0 ? 0 : 1)) % subjectQueue.length]
        : primarySubject;

    const blocks: RoutineBlock[] = [];

    // Block 1: Warm-up / Spaced Review
    blocks.push({
      id: `d-${dayIdx}-b1`,
      label: dueReviewCount > 0 && dayIdx <= 2 ? 'Error-Notebook Review' : 'Formula & Concept Warm-Up',
      blockType: 'review',
      minutes: reviewMin,
      detail:
        dueReviewCount > 0 && dayIdx <= 2
          ? `Revisit ${dueReviewCount} missed question${dueReviewCount === 1 ? '' : 's'} from your error notebook before new study.`
          : `Quick 1-page recall of formulas/definitions${primarySubject ? ` in ${primarySubject.name}` : ''}.`,
      href: dueReviewCount > 0 ? '/dashboard' : primarySubject ? `/class/${classId}/${primarySubject.id}#books` : undefined,
    });

    // Block 2: Core Weak-Topic / Chapter Study
    if (primarySubject && primaryChapter) {
      const lessonHref = primaryTopic
        ? `/learn/${classId}/${primarySubject.id}/${primaryChapter.id}/${primaryTopic.id}`
        : `/class/${classId}/${primarySubject.id}`;
      blocks.push({
        id: `d-${dayIdx}-b2`,
        label: `${primarySubject.name}: ${primaryChapter.title}`,
        blockType: 'learn',
        minutes: coreMin,
        subjectId: primarySubject.id,
        subjectName: primarySubject.name,
        chapterTitle: primaryChapter.title,
        isWeakPriority: effectiveWeakSet.has(primarySubject.id) || primaryReason.startsWith('Matched') || primaryReason.startsWith('Missed'),
        detail: `${primaryReason} — ${
          targetGoal === 'concept-foundation'
            ? 'Watch video lecture + read NCERT notes carefully.'
            : 'Revise study notes, solved examples, and key derivations.'
        }`,
        href: lessonHref,
      });
      subjectMinutesMap.set(
        primarySubject.id,
        (subjectMinutesMap.get(primarySubject.id) || 0) + coreMin + Math.round(reviewMin * 0.5),
      );
    }

    // Block 3: Practice Quiz OR Timed PYQ/Mock Paper
    const practiceSubject = secondarySubject || primarySubject;
    if (practiceSubject) {
      const papers = getExamPapersForClass(classId, practiceSubject.id);
      const pickedPaper = papers.length > 0 ? papers[dayIdx % papers.length] : undefined;

      if (isPyqDay && pickedPaper) {
        blocks.push({
          id: `d-${dayIdx}-b3`,
          label: `Timed ${pickedPaper.kind}: ${practiceSubject.name}`,
          blockType: 'pyq',
          minutes: practiceMin,
          subjectId: practiceSubject.id,
          subjectName: practiceSubject.name,
          isWeakPriority: effectiveWeakSet.has(practiceSubject.id),
          detail: `Attempt ${pickedPaper.title} (${pickedPaper.year}) and review any missed topic links.`,
          href: `/quiz/paper/${pickedPaper.id}`,
        });
      } else {
        const chForQuiz =
          practiceSubject.id === primarySubject?.id && primaryChapter
            ? primaryChapter
            : practiceSubject.chapters[(dayIdx) % Math.max(1, practiceSubject.chapters.length)];
        blocks.push({
          id: `d-${dayIdx}-b3`,
          label:
            targetGoal === 'boards-90' && dayIdx % 2 === 1
              ? `Predictable Board Drill: ${practiceSubject.name}`
              : `Practice Quiz: ${chForQuiz?.title || practiceSubject.name}`,
          blockType: 'practice',
          minutes: practiceMin,
          subjectId: practiceSubject.id,
          subjectName: practiceSubject.name,
          chapterTitle: chForQuiz?.title,
          isWeakPriority: effectiveWeakSet.has(practiceSubject.id),
          detail:
            targetGoal === 'boards-90' && dayIdx % 2 === 1
              ? `Solve high-weightage predictable board questions in ${practiceSubject.name}.`
              : `Complete chapter quiz and retry missed questions only.`,
          href:
            targetGoal === 'boards-90' && dayIdx % 2 === 1
              ? `/quiz/predictable/${classId}/${practiceSubject.id}`
              : chForQuiz
              ? `/quiz/${classId}/${practiceSubject.id}/${chForQuiz.id}`
              : `/class/${classId}/${practiceSubject.id}`,
        });
      }

      subjectMinutesMap.set(
        practiceSubject.id,
        (subjectMinutesMap.get(practiceSubject.id) || 0) + practiceMin,
      );
    }

    // Block 4: Daily Recap & Mistake Log
    blocks.push({
      id: `d-${dayIdx}-b4`,
      label: 'Mistake Check & Tomorrow Prep',
      blockType: 'recap',
      minutes: recapMin,
      detail: 'Note 2 tricky formulas or errors from today’s practice to re-test tomorrow.',
    });

    const tags = Array.from(
      new Set(blocks.map((b) => b.subjectName).filter((s): s is string => Boolean(s))),
    );
    const focusTitle = primaryChapter
      ? `${primarySubject?.name}: ${primaryChapter.title}`
      : isPyqDay
      ? 'PYQ & Mock Practice Day'
      : 'Core Concept & Quiz Day';

    days.push({
      dayIndex: dayIdx,
      dayKey,
      dateLabel,
      focusTitle,
      isLightDay: false,
      totalMinutes: blocks.reduce((sum, b) => sum + b.minutes, 0),
      subjectTags: tags,
      blocks,
    });
  }

  const totalAllocated = Array.from(subjectMinutesMap.values()).reduce((a, b) => a + b, 0);
  const subjectAllocations: SubjectAllocation[] = subjects.map((sub) => {
    const mins = subjectMinutesMap.get(sub.id) || 0;
    const totalTopics = sub.chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
    const doneTopics = sub.chapters.reduce(
      (acc, ch) => acc + ch.topics.filter((t) => completedTopicIds.has(t.id)).length,
      0,
    );
    return {
      subjectId: sub.id,
      subjectName: sub.name,
      minutes: mins,
      sharePercent: totalAllocated > 0 ? Math.round((mins / totalAllocated) * 100) : 0,
      isWeak: effectiveWeakSet.has(sub.id),
      isAutoFlagged: autoWeakSet.has(sub.id),
      completionPercent: totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0,
    };
  });

  return {
    daysLeft,
    phaseLabel,
    phaseNote,
    autoWeakSubjects: [...autoWeakSet],
    effectiveWeakSubjects: [...effectiveWeakSet],
    matchedWeakTopics,
    suggestedTopics,
    subjectAllocations,
    days,
  };
}
