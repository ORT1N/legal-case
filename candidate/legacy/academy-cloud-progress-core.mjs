const CATEGORY_ID = /^[A-Za-z0-9_-]{1,64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function itemForCategory(category) {
  if (typeof category !== 'string' || !CATEGORY_ID.test(category)) {
    throw new TypeError('Invalid Academy category');
  }
  return `academy-${category}`;
}

export function isConfirmedLearner(user) {
  return Boolean(user && typeof user.id === 'string' && user.id &&
    user.email_confirmed_at && user.is_anonymous !== true);
}

export function isPositionInCourse(position, courseLength) {
  return Number.isInteger(position) && Number.isInteger(courseLength) &&
    courseLength > 0 && position >= 0 && position < courseLength;
}

export function progressPayload(userId, category, position, updatedAt) {
  if (typeof userId !== 'string' || !userId || !Number.isInteger(position) ||
      position < 0 || position > 100000) {
    throw new TypeError('Invalid Academy progress payload');
  }
  const payload = {
    user_id: userId,
    module: 'academy',
    item: itemForCategory(category),
    position,
  };
  if (updatedAt !== undefined) {
    if (typeof updatedAt !== 'string' || !Number.isFinite(Date.parse(updatedAt))) {
      throw new TypeError('Invalid Academy progress revision');
    }
    payload.updated_at = updatedAt;
  }
  return payload;
}

export function examResultPayload(userId, exam) {
  if (typeof userId !== 'string' || !userId || !exam || !UUID.test(exam.attemptId)
    || !CATEGORY_ID.test(exam.category) || !Number.isInteger(exam.score) || exam.score < 0 || exam.score > 100
    || typeof exam.at !== 'string' || !Number.isFinite(Date.parse(exam.at))) {
    throw new TypeError('Invalid Academy exam result');
  }
  return {
    user_id: userId,
    attempt_id: exam.attemptId,
    category: exam.category,
    score: exam.score,
    completed_at: new Date(exam.at).toISOString(),
  };
}

export function examResultFromCloud(row) {
  if (!row || !UUID.test(row.attempt_id) || !CATEGORY_ID.test(row.category)
    || !Number.isInteger(row.score) || row.score < 0 || row.score > 100
    || typeof row.completed_at !== 'string' || !Number.isFinite(Date.parse(row.completed_at))) return null;
  return { attemptId: row.attempt_id, category: row.category, score: row.score, at: new Date(row.completed_at).toISOString() };
}

export function nextRevision(previousRevision, now = Date.now(), random = Math.random()) {
  const previous = Date.parse(previousRevision);
  const safeNow = Number.isFinite(now) ? now : Date.now();
  const timestamp = new Date(Number.isFinite(previous) && safeNow <= previous ? previous + 1 : safeNow)
    .toISOString();
  const fraction = String(Math.max(0, Math.min(999, Math.floor(random * 1000))))
    .padStart(3, '0');
  return `${timestamp.slice(0, -1)}${fraction}Z`;
}
