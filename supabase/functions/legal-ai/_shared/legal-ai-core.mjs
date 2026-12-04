export const IIN_LIKE_SEQUENCE = /(?:^|\D)\d(?:[\s-]*\d){11}(?!\d)/u;
export const QUESTION_MAX_LENGTH = 1400;
export const ANSWER_MAX_LENGTH = 12000;

export function validateLegalAiQuestion(question) {
  if (typeof question !== 'string') return { ok:false, reason:'invalid_question' };
  const text = question.trim();
  if (text.length < 8 || text.length > QUESTION_MAX_LENGTH) return { ok:false, reason:'invalid_question' };
  if (IIN_LIKE_SEQUENCE.test(text)) return { ok:false, reason:'iin_detected' };
  return { ok:true, text };
}

export function extractResponseText(payload) {
  if (!payload || !Array.isArray(payload.output)) return '';
  return payload.output.flatMap(item => Array.isArray(item?.content) ? item.content : [])
    .filter(part => part?.type === 'output_text' && typeof part.text === 'string')
    .map(part => part.text.trim())
    .filter(Boolean)
    .join('\n\n')
    .slice(0, ANSWER_MAX_LENGTH);
}

export function isLegalAiConfigured(env) {
  return env.enabled === 'true'
    && typeof env.apiKey === 'string' && env.apiKey.length > 20
    && typeof env.model === 'string' && /^[A-Za-z0-9_.-]{1,80}$/u.test(env.model);
}
