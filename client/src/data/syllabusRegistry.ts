import type { ClassId, SyllabusMetadata } from '../types';

export const CURRENT_ACADEMIC_SESSION = '2026-27';

const CBSE_CURRICULUM_INDEX = 'https://cbseacademic.nic.in/curriculum_2027.html';
const NCERT_TEXTBOOK_INDEX = 'https://ncert.nic.in/textbook.php';

export function getSyllabusMetadata(classId: ClassId): SyllabusMetadata {
  return {
    board: classId === '8' ? 'NCERT-aligned' : 'CBSE',
    academicSession: CURRENT_ACADEMIC_SESSION,
    sourceUrl: classId === '8' ? NCERT_TEXTBOOK_INDEX : CBSE_CURRICULUM_INDEX,
    reviewStatus: 'Official source linked; content audit pending',
  };
}
