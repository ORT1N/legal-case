export function isVerifiedLearner(
  user: import('@supabase/supabase-js').User | null,
  expectedUserId: string,
): user is import('@supabase/supabase-js').User & {
  email: string;
  email_confirmed_at: string;
  is_anonymous: false;
};
export function validLearningPosition(input: {
  module: string;
  item: string;
  position: number | undefined;
  maximum: number;
}): boolean;
export function nextLearningRevision(previous: string | null, now?: number, random?: () => number): string;
export function saveLearningPosition(client: import('@supabase/supabase-js').SupabaseClient, input: {
  userId: string;
  module: 'academy' | 'cases' | 'simulator' | 'exam' | 'study';
  item: string;
  position: number;
  confirmOverwrite: () => boolean;
  now?: number;
  random?: () => number;
}): Promise<
  | {status: 'saved' | 'cancelled' | 'conflict'}
  | {status: 'error'; error: {code?: string}}
>;
