// Simple spaced repetition (Leitner boxes).
// "Difficult"  → back to box 0, due again in 1 minute and re-shown in this session after 2 cards.
// "Need more practice" → stays in a low box, due in 10 minutes and re-shown at the end of the session.
// "Understood" → moves up a box; the gap grows: 1, 3, 7, 14, 30 days.
const MIN = 60 * 1000, DAY = 24 * 60 * MIN;
export const INTERVALS = [1, 3, 7, 14, 30]; // days for boxes 1..5

export function rateCard(card = { box: 0, reviews: 0 }, rating, now = Date.now()) {
  const reviews = (card.reviews || 0) + 1;
  if (rating === 'difficult') return { box: 0, due: now + MIN, reviews, last: rating };
  if (rating === 'practice') return { box: Math.min(card.box || 0, 1), due: now + 10 * MIN, reviews, last: rating };
  const box = Math.min((card.box || 0) + 1, INTERVALS.length);
  return { box, due: now + INTERVALS[box - 1] * DAY, reviews, last: rating };
}

export const isDue = (state, now = Date.now()) => !state || !state.due || state.due <= now;

export function dueCount(cards, progressCards, now = Date.now()) {
  return cards.filter((c) => isDue(progressCards[c.id], now)).length;
}

// Order: difficult/practice cards first, then unseen, then others that are due.
export function buildQueue(cards, progressCards, { limit = 20, onlyDue = true } = {}) {
  const now = Date.now();
  const scored = cards
    .filter((c) => !onlyDue || isDue(progressCards[c.id], now))
    .map((c) => {
      const s = progressCards[c.id];
      const rank = !s ? 1 : s.last === 'difficult' ? 0 : s.last === 'practice' ? 0.5 : 2;
      return { c, rank, r: Math.random() };
    })
    .sort((a, b) => a.rank - b.rank || a.r - b.r);
  return scored.slice(0, limit).map((x) => x.c);
}
