import type {
  ClassId,
  QuizScoreRecord,
  RecentlyViewedItem,
  RecommendationFeedbackRecord,
  SpacedReviewItem,
  StudyPlanSettings,
  StudyStreak,
} from '../types';
import { EMPTY_STUDY_STREAK } from './studyStreak';

export interface ProgressSnapshot {
  completedTopics: string[];
  activeClass: ClassId;
  quizScores: Record<string, QuizScoreRecord>;
  recentlyViewed: RecentlyViewedItem[];
  recommendationFeedback: Record<string, RecommendationFeedbackRecord>;
  reviewItems: Record<string, SpacedReviewItem>;
  studyPlan: StudyPlanSettings;
  studyStreak: StudyStreak;
  learningMode: 'video' | 'text';
  checkedObjectives: Record<string, Record<number, boolean>>;
  updatedAt: string;
}

export interface RemoteProgressPayload {
  completedTopics?: string[];
  activeClass?: ClassId;
  quizScores?: Record<string, QuizScoreRecord>;
  recentlyViewed?: RecentlyViewedItem[];
  recommendationFeedback?: Record<string, RecommendationFeedbackRecord>;
  reviewItems?: Record<string, SpacedReviewItem>;
  studyPlan?: StudyPlanSettings;
  studyStreak?: StudyStreak;
  learningMode?: 'video' | 'text';
  checkedObjectives?: Record<string, Record<number, boolean>>;
  updatedAt?: string;
}

function mergeQuizScores(
  localScores: Record<string, QuizScoreRecord>,
  remoteScores: Record<string, QuizScoreRecord> = {},
): Record<string, QuizScoreRecord> {
  const merged = { ...localScores };
  for (const [qId, rec] of Object.entries(remoteScores)) {
    if (!rec) continue;
    const localRec = merged[qId];
    if (!localRec || Date.parse(rec.date || '') >= Date.parse(localRec.date || '')) {
      merged[qId] = { ...rec, quizId: rec.quizId || qId };
    }
  }
  return merged;
}

function mergeRecentlyViewed(
  localItems: RecentlyViewedItem[],
  remoteItems: RecentlyViewedItem[] = [],
): RecentlyViewedItem[] {
  const byId = new Map<string, RecentlyViewedItem>();
  for (const item of [...localItems, ...remoteItems]) {
    if (!item?.topicId) continue;
    const existing = byId.get(item.topicId);
    if (!existing || item.timestamp > existing.timestamp) {
      byId.set(item.topicId, item);
    }
  }
  return [...byId.values()].sort((a, b) => b.timestamp - a.timestamp).slice(0, 8);
}

function mergeStreak(localStreak: StudyStreak, remoteStreak?: StudyStreak): StudyStreak {
  if (!remoteStreak) return localStreak;
  const mergedDates = Array.from(
    new Set([...(localStreak.activeDates || []), ...(remoteStreak.activeDates || [])]),
  )
    .sort()
    .slice(-60);
  const lastDate =
    (localStreak.lastActiveDate || '') >= (remoteStreak.lastActiveDate || '')
      ? localStreak.lastActiveDate
      : remoteStreak.lastActiveDate;
  return {
    currentStreak: Math.max(localStreak.currentStreak || 0, remoteStreak.currentStreak || 0),
    longestStreak: Math.max(localStreak.longestStreak || 0, remoteStreak.longestStreak || 0),
    lastActiveDate: lastDate,
    activeDates: mergedDates,
  };
}

/**
 * Reconciles local browser cache with authoritative server state on login or reload.
 * - If the local browser has no newer unsynced mutations (`dirtyAtMs <= remoteUpdatedAtMs`),
 *   server state wins cleanly across all fields (preserving uncompletes and resets from other devices).
 * - If the local browser has newer unsynced mutations (`dirtyAtMs > remoteUpdatedAtMs`),
 *   offline local progress is merged safely and flagged to push immediately to the server.
 */
export function reconcileRemoteProgress(params: {
  local: ProgressSnapshot;
  remote: RemoteProgressPayload | null | undefined;
  localDirtyAtMs: number;
  sameAccountCached: boolean;
}): { next: ProgressSnapshot; shouldPushToServer: boolean } {
  const { local, remote, localDirtyAtMs, sameAccountCached } = params;

  if (!remote) {
    return {
      next: local,
      shouldPushToServer: sameAccountCached && localDirtyAtMs > 0,
    };
  }

  const remoteUpdatedAtMs = Date.parse(remote.updatedAt || '') || 0;
  const hasNewerLocalUnsynced = sameAccountCached && localDirtyAtMs > 0 && localDirtyAtMs > remoteUpdatedAtMs;

  if (!hasNewerLocalUnsynced) {
    const normalizedScores: Record<string, QuizScoreRecord> = {};
    if (remote.quizScores && typeof remote.quizScores === 'object') {
      for (const [qId, rec] of Object.entries(remote.quizScores)) {
        if (rec) normalizedScores[qId] = { ...rec, quizId: rec.quizId || qId };
      }
    }

    return {
      next: {
        completedTopics: Array.isArray(remote.completedTopics) ? Array.from(new Set(remote.completedTopics)) : [],
        activeClass: remote.activeClass || local.activeClass,
        quizScores: normalizedScores,
        recentlyViewed: Array.isArray(remote.recentlyViewed) ? remote.recentlyViewed.slice(0, 8) : [],
        recommendationFeedback:
          remote.recommendationFeedback && typeof remote.recommendationFeedback === 'object'
            ? remote.recommendationFeedback
            : {},
        reviewItems:
          remote.reviewItems && typeof remote.reviewItems === 'object'
            ? remote.reviewItems
            : {},
        studyPlan:
          remote.studyPlan && typeof remote.studyPlan === 'object'
            ? remote.studyPlan
            : { examDate: '', dailyMinutes: 60 },
        studyStreak:
          remote.studyStreak && typeof remote.studyStreak === 'object'
            ? remote.studyStreak
            : EMPTY_STUDY_STREAK,
        learningMode: remote.learningMode === 'text' ? 'text' : (remote.learningMode === 'video' ? 'video' : local.learningMode),
        checkedObjectives:
          remote.checkedObjectives && typeof remote.checkedObjectives === 'object'
            ? remote.checkedObjectives
            : {},
        updatedAt: remote.updatedAt || new Date().toISOString(),
      },
      shouldPushToServer: false,
    };
  }

  // Offline / unsynced edits happened on this device more recently than remote.updatedAt: merge cleanly.
  const mergedObjectives: Record<string, Record<number, boolean>> = {
    ...(remote.checkedObjectives || {}),
  };
  for (const [tId, map] of Object.entries(local.checkedObjectives || {})) {
    mergedObjectives[tId] = { ...(mergedObjectives[tId] || {}), ...map };
  }

  return {
    next: {
      completedTopics: Array.from(
        new Set([...(remote.completedTopics || []), ...local.completedTopics]),
      ),
      activeClass: local.activeClass || remote.activeClass || '10',
      quizScores: mergeQuizScores(local.quizScores, remote.quizScores),
      recentlyViewed: mergeRecentlyViewed(local.recentlyViewed, remote.recentlyViewed),
      recommendationFeedback: {
        ...(remote.recommendationFeedback || {}),
        ...local.recommendationFeedback,
      },
      reviewItems: {
        ...(remote.reviewItems || {}),
        ...local.reviewItems,
      },
      studyPlan: local.studyPlan?.examDate ? local.studyPlan : remote.studyPlan || local.studyPlan,
      studyStreak: mergeStreak(local.studyStreak, remote.studyStreak),
      learningMode: local.learningMode,
      checkedObjectives: mergedObjectives,
      updatedAt: new Date(localDirtyAtMs).toISOString(),
    },
    shouldPushToServer: true,
  };
}
