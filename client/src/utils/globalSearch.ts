import { CURRICULUM_DATA } from '../data/curriculumData';
import { EXAM_PAPERS } from '../data/boardExamData';
import { SUBJECT_BOOKS } from '../data/subjectBooksData';
import type { ClassId } from '../types';

export interface GlobalSearchResult {
  id: string;
  kind: 'Subject' | 'Chapter' | 'Topic' | 'Book' | 'Paper';
  title: string;
  subtitle: string;
  href: string;
  classId: ClassId;
}

const ALL_CLASSES: ClassId[] = ['8', '9', '10', '11', '12'];

export function searchVidyaPath(
  rawQuery: string,
  preferredClass?: ClassId,
  limit = 16,
): GlobalSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const results: GlobalSearchResult[] = [];
  const terms = q.split(/\s+/).filter(Boolean);
  const matchesAll = (text: string) => {
    const lower = text.toLowerCase();
    return terms.every((t) => lower.includes(t));
  };

  for (const cls of ALL_CLASSES) {
    const subjects = CURRICULUM_DATA[cls] || [];
    for (const sub of subjects) {
      if (matchesAll(`${sub.name} ${sub.description} class ${cls}`)) {
        results.push({
          id: `sub-${cls}-${sub.id}`,
          kind: 'Subject',
          title: sub.name,
          subtitle: `Class ${cls} • ${sub.chapters.length} Chapters`,
          href: `/class/${cls}/${sub.id}`,
          classId: cls,
        });
      }

      for (const ch of sub.chapters) {
        if (matchesAll(`${ch.title} ${ch.description} ${sub.name} class ${cls}`)) {
          results.push({
            id: `ch-${cls}-${sub.id}-${ch.id}`,
            kind: 'Chapter',
            title: ch.title,
            subtitle: `Class ${cls} ${sub.name} • Ch. ${ch.chapterNumber}`,
            href: `/class/${cls}/${sub.id}`,
            classId: cls,
          });
        }

        for (const top of ch.topics) {
          if (matchesAll(`${top.title} ${top.description} ${ch.title} ${sub.name} class ${cls}`)) {
            results.push({
              id: `top-${top.id}`,
              kind: 'Topic',
              title: top.title,
              subtitle: `Class ${cls} ${sub.name} • ${ch.title}`,
              href: `/learn/${cls}/${sub.id}/${ch.id}/${top.id}`,
              classId: cls,
            });
          }
        }
      }

      const books = SUBJECT_BOOKS[cls]?.[sub.id] || [];
      for (const b of books) {
        if (matchesAll(`${b.title} ${b.authors} ${b.publisher} ${sub.name} class ${cls}`)) {
          results.push({
            id: b.id,
            kind: 'Book',
            title: b.title,
            subtitle: `Class ${cls} ${sub.name} • ${b.authors} (${b.category})`,
            href: `/class/${cls}/${sub.id}#books`,
            classId: cls,
          });
        }
      }
    }
  }

  for (const paper of EXAM_PAPERS) {
    if (matchesAll(`${paper.title} ${paper.kind} ${paper.year} ${paper.subjectName} class ${paper.classId}`)) {
      results.push({
        id: paper.id,
        kind: 'Paper',
        title: paper.title,
        subtitle: `${paper.kind} • ${paper.totalMarks} Marks • ${paper.duration}`,
        href: `/quiz/paper/${paper.id}`,
        classId: paper.classId,
      });
    }
  }

  // Prioritize active class results first, then kind priority
  const kindOrder: Record<GlobalSearchResult['kind'], number> = {
    Subject: 0,
    Chapter: 1,
    Topic: 2,
    Paper: 3,
    Book: 4,
  };

  results.sort((a, b) => {
    const aPreferred = preferredClass && a.classId === preferredClass ? 0 : 1;
    const bPreferred = preferredClass && b.classId === preferredClass ? 0 : 1;
    if (aPreferred !== bPreferred) return aPreferred - bPreferred;
    return kindOrder[a.kind] - kindOrder[b.kind];
  });

  return results.slice(0, limit);
}
