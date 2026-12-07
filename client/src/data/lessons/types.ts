import type {
  CommonMistake,
  KeyConceptOrFormula,
  PracticeQuestion,
  StudyNoteSection,
  TopicVerification,
  WorkedExample,
} from '../../types';

export interface AuthoredTopicContent {
  topicTitle?: string;
  duration?: string;
  description?: string;
  objectives: string[];
  prerequisites: string[];
  keyFormulasOrConcepts?: KeyConceptOrFormula[];
  studyNotes: StudyNoteSection[];
  workedExamples: WorkedExample[];
  commonMistakes: CommonMistake[];
  practiceQuestions: PracticeQuestion[];
  recap: string[];
  verification?: TopicVerification;
}

export type ChapterLessonMap = Record<string, AuthoredTopicContent>;

export function lessonKey(grade: string, subjectId: string, chapterTitle: string): string {
  return `${grade}:${subjectId}:${chapterTitle.trim().toLocaleLowerCase()}`;
}
