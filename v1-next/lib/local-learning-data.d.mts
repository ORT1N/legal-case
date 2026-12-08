export type CaseOptions = Record<string, number>;
export type LocalLearningData = {
  schemaVersion: 1;
  caseProgress: Record<string, number>;
  bookmarks: string[];
  caseDrafts: Record<string, string>;
  academy: {courses: Record<string, unknown>; exams: unknown[]};
  academyAnswers: Record<string, number>;
  positions: Record<string, number>;
  reviewSchedule: Record<string, {reviewedAt: number; dueAt: number; rating: number; history: Array<{reviewedAt: number; rating: number}>}>;
  answerHistory: Array<{module: 'academy' | 'cases'; caseId: string; selectedOption: number; correct: boolean; attemptedAt: number}>;
};

export const LOCAL_LEARNING_DATA_KEY: string;
export const LEGACY_GUEST_PROGRESS_KEY: string;
export const LEGACY_GUEST_BOOKMARKS_KEY: string;
export const LEGACY_GUEST_ACADEMY_KEY: string;
export function parseLegacyLearningExport(text: string, caseOptions?: CaseOptions): LocalLearningData;
export function readLocalLearningData(storage: Pick<Storage, 'getItem' | 'setItem'> | null, caseOptions?: CaseOptions, scope?: string): LocalLearningData;
export function mergeLegacyLearningExport(storage: Pick<Storage, 'getItem' | 'setItem'>, imported: LocalLearningData, caseOptions?: CaseOptions, scope?: string): {answers: number; bookmarks: number; notes: number; academyCourses: number};
export function migrateLegacyGuestData(storage: Storage | null, caseOptions?: CaseOptions): {answers: number; bookmarks: number; notes: number; academyCourses: number};
export function readLocalPosition(storage: Pick<Storage, 'getItem' | 'setItem'> | null, module: string, item: string, maximum: number, caseOptions?: CaseOptions, scope?: string): number;
export function writeLocalPosition(storage: Pick<Storage, 'getItem' | 'setItem'>, module: string, item: string, position: number, maximum: number, caseOptions?: CaseOptions, scope?: string): boolean;
export function writeLocalReview(storage: Pick<Storage, 'getItem' | 'setItem'>, caseId: string, rating: number, reviewedAt?: number, caseOptions?: CaseOptions, scope?: string): boolean;
export function recordLocalAnswerAttempt(storage: Pick<Storage, 'getItem' | 'setItem'>, module: 'academy' | 'cases', caseId: string, selectedOption: number, correct: boolean, attemptedAt?: number, caseOptions?: CaseOptions, scope?: string): boolean;
export function dueLocalReviews(storage: Pick<Storage, 'getItem' | 'setItem'> | null, now?: number, caseOptions?: CaseOptions, scope?: string): string[];
export function toggleLocalBookmark(storage: Pick<Storage, 'getItem' | 'setItem'>, caseId: string, caseOptions?: CaseOptions, scope?: string): boolean;
export function writeLocalCaseDraft(storage: Pick<Storage, 'getItem' | 'setItem'>, caseId: string, text: string, caseOptions?: CaseOptions, scope?: string): boolean;
export function buildLocalLearningExport(storage: Pick<Storage, 'getItem' | 'setItem'> | null, caseOptions?: CaseOptions, exportedAt?: string, scope?: string): Record<string, unknown>;
