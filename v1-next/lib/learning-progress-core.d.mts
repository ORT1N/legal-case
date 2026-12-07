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
