const CATEGORY_ID = /^[A-Za-z0-9_-]{1,64}$/;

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

export function nextRevision(previousRevision, now = Date.now(), random = Math.random()) {
  const previous = Date.parse(previousRevision);
  const safeNow = Number.isFinite(now) ? now : Date.now();
  const timestamp = new Date(Number.isFinite(previous) && safeNow <= previous ? previous + 1 : safeNow)
    .toISOString();
  const fraction = String(Math.max(0, Math.min(999, Math.floor(random * 1000))))
    .padStart(3, '0');
  return `${timestamp.slice(0, -1)}${fraction}Z`;
}
