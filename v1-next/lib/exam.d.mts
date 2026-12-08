export const types: readonly (readonly [string, string, string])[];
export const questions: readonly (readonly [string, string, string])[];
export const modes: readonly (readonly [string, string, string])[];
export function remaining(deadline: number, now: number): number;
export function grade(key: readonly string[], answers: readonly (string | null)[]): number | null;
export function selectPracticeQuestions<T>(cases: readonly T[], count?: number): T[];
