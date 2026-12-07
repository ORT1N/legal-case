export const IIN_LIKE_SEQUENCE = /(?:^|[^\p{Nd}])\p{Nd}(?:[\s\p{P}\p{Cf}]{0,2}\p{Nd}){11}(?!\p{Nd})/u;
export const QUESTION_MAX_LENGTH = 1400;
export const ANSWER_MAX_LENGTH = 12000;
export const LEGAL_AI_SYSTEM_INSTRUCTIONS = Object.freeze({
  kk: 'Сен Қазақстан құқығын үйренуге арналған оқу көмекшісісің. Бұл заңгердің кеңесі емес. Заң нормасын ойдан шығарма, бап нөміріне сенімді болмасаң оны ашық айт және ресми Әділет дереккөзінен тексеруді ұсын. Жеке іске кепіл нәтиже берме. Тек гипотетикалық, құпия емес сұраққа жауап бер. Қысқа, түсінікті қазақ тілінде жаз.',
  ru: 'Ты учебный помощник для изучения права Казахстана, а не юридический консультант. Не выдумывай нормы и номера статей; если не уверен, прямо скажи и предложи проверить норму в официальной системе Әділет. Не гарантируй исход личного дела. Отвечай только на гипотетический вопрос без конфиденциальных сведений, кратко и понятным русским языком.',
  en: 'You are an educational assistant for learning Kazakhstan law, not a legal adviser. Do not invent statutes or article numbers; if uncertain, say so and recommend checking the official Adilet system. Never guarantee an outcome in a personal case. Answer only hypothetical questions without confidential information, briefly and in clear English.'
});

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

export function isOfficialSourceSearchEnabled(serverFlag, userConsent) {
  return serverFlag === 'true' && userConsent === true;
}

export function buildLegalAiRequest({ model, instructions, input, searchOfficialSources = false }) {
  return {
    model,
    instructions,
    input,
    max_output_tokens:400,
    store:false,
    ...(searchOfficialSources ? {
      tools:[{ type:'web_search', filters:{ allowed_domains:['adilet.zan.kz'] } }],
      include:['web_search_call.action.sources']
    } : {})
  };
}

export function extractResponseSources(payload, limit = 5) {
  if (!payload || !Array.isArray(payload.output)) return [];
  const candidates = [];
  for (const item of payload.output) {
    for (const part of Array.isArray(item?.content) ? item.content : []) {
      for (const annotation of Array.isArray(part?.annotations) ? part.annotations : []) {
        if (annotation?.type !== 'url_citation') continue;
        const citation = annotation.url_citation ?? annotation;
        candidates.push({ url:citation?.url, title:citation?.title });
      }
    }
    for (const source of Array.isArray(item?.action?.sources) ? item.action.sources : []) {
      candidates.push({ url:source?.url, title:source?.title });
    }
  }

  const sources = [];
  const seen = new Set();
  for (const candidate of candidates) {
    if (typeof candidate.url !== 'string' || candidate.url.length > 2048) continue;
    let url;
    try { url = new URL(candidate.url); } catch { continue; }
    if (url.protocol !== 'https:' || url.hostname !== 'adilet.zan.kz' || url.username || url.password || !/^\/(?:rus|kaz|eng)\/docs(?:\/|$)/u.test(url.pathname)) continue;
    url.hash = '';
    const href = url.toString();
    if (seen.has(href)) continue;
    seen.add(href);
    const title = typeof candidate.title === 'string' ? candidate.title.trim().slice(0, 180) : '';
    sources.push({ url:href, title:title || 'Әділет' });
    if (sources.length >= Math.max(1, Math.min(10, Number.isInteger(limit) ? limit : 5))) break;
  }
  return sources;
}

export function isLegalAiConfigured(env) {
  return env.enabled === 'true'
    && typeof env.apiKey === 'string' && env.apiKey.length > 20
    && typeof env.model === 'string' && /^[A-Za-z0-9_.-]{1,80}$/u.test(env.model);
}
