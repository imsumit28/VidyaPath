import type { Topic } from '../../types';
import { lessonKey, type AuthoredTopicContent, type ChapterLessonMap } from './types';

import { EXISTING_TOPIC_ENRICHMENTS } from './class10ExistingEnrichments';
import { CLASS_10_MATH_LESSONS } from './class10Math';
import { CLASS_10_SCIENCE_LESSONS } from './class10Science';
import { CLASS_10_SST_LESSONS } from './class10SocialScience';
import { CLASS_10_ENGLISH_LESSONS } from './class10English';

import { CLASS_9_MATH_LESSONS } from './class9Math';
import { CLASS_9_SCIENCE_LESSONS } from './class9Science';
import { CLASS_9_SST_LESSONS } from './class9SocialScience';
import { CLASS_9_ENGLISH_LESSONS } from './class9English';

import { CLASS_8_MATH_LESSONS } from './class8Math';
import { CLASS_8_SCIENCE_LESSONS } from './class8Science';
import { CLASS_8_SST_LESSONS } from './class8SocialScience';
import { CLASS_8_ENGLISH_LESSONS } from './class8English';

import { CLASS_11_MATH_LESSONS } from './class11Math';
import { CLASS_11_PHYSICS_LESSONS } from './class11Physics';
import { CLASS_11_CHEMISTRY_LESSONS } from './class11Chemistry';
import { CLASS_11_BIOLOGY_LESSONS } from './class11Biology';
import { CLASS_11_ENGLISH_LESSONS } from './class11English';

import { CLASS_12_EXISTING_ENRICHMENTS, CLASS_12_MATH_LESSONS } from './class12Math';
import { CLASS_12_PHYSICS_LESSONS } from './class12Physics';
import { CLASS_12_CHEMISTRY_LESSONS } from './class12Chemistry';
import { CLASS_12_BIOLOGY_LESSONS } from './class12Biology';
import { CLASS_12_ENGLISH_LESSONS } from './class12English';

export { lessonKey, type AuthoredTopicContent, type ChapterLessonMap };

export const ALL_AUTHORED_LESSONS: ChapterLessonMap = {
  ...CLASS_8_MATH_LESSONS,
  ...CLASS_8_SCIENCE_LESSONS,
  ...CLASS_8_SST_LESSONS,
  ...CLASS_8_ENGLISH_LESSONS,

  ...CLASS_9_MATH_LESSONS,
  ...CLASS_9_SCIENCE_LESSONS,
  ...CLASS_9_SST_LESSONS,
  ...CLASS_9_ENGLISH_LESSONS,

  ...CLASS_10_MATH_LESSONS,
  ...CLASS_10_SCIENCE_LESSONS,
  ...CLASS_10_SST_LESSONS,
  ...CLASS_10_ENGLISH_LESSONS,

  ...CLASS_11_MATH_LESSONS,
  ...CLASS_11_PHYSICS_LESSONS,
  ...CLASS_11_CHEMISTRY_LESSONS,
  ...CLASS_11_BIOLOGY_LESSONS,
  ...CLASS_11_ENGLISH_LESSONS,

  ...CLASS_12_MATH_LESSONS,
  ...CLASS_12_PHYSICS_LESSONS,
  ...CLASS_12_CHEMISTRY_LESSONS,
  ...CLASS_12_BIOLOGY_LESSONS,
  ...CLASS_12_ENGLISH_LESSONS,
};

export const ALL_TOPIC_ENRICHMENTS: Record<string, Partial<Topic>> = {
  ...EXISTING_TOPIC_ENRICHMENTS,
  ...CLASS_12_EXISTING_ENRICHMENTS,
};

export function findAuthoredLesson(grade: string, subjectId: string, chapterTitle: string): AuthoredTopicContent | undefined {
  return ALL_AUTHORED_LESSONS[lessonKey(grade, subjectId, chapterTitle)];
}

export function applyAuthoredUpgradeToTopic(topic: Topic): Topic {
  const fullUpgrade = ALL_AUTHORED_LESSONS[topic.id];
  if (fullUpgrade) {
    return {
      ...topic,
      title: fullUpgrade.topicTitle ?? topic.title,
      duration: fullUpgrade.duration ?? topic.duration,
      description: fullUpgrade.description ?? topic.description,
      objectives: fullUpgrade.objectives,
      prerequisites: fullUpgrade.prerequisites,
      keyFormulasOrConcepts: fullUpgrade.keyFormulasOrConcepts ?? topic.keyFormulasOrConcepts,
      studyNotes: fullUpgrade.studyNotes,
      workedExamples: fullUpgrade.workedExamples,
      commonMistakes: fullUpgrade.commonMistakes,
      practiceQuestions: fullUpgrade.practiceQuestions,
      recap: fullUpgrade.recap,
      verification: fullUpgrade.verification ?? topic.verification,
    };
  }

  const enrichment = ALL_TOPIC_ENRICHMENTS[topic.id];
  if (enrichment) {
    return {
      ...topic,
      ...enrichment,
    };
  }

  return topic;
}
