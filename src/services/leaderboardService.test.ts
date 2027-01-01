import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeNextXpStats,
  deriveAnonCode,
  getAvatarInitials,
  getMYTDayKey,
  getMYTMonthKey,
  getMYTTimeUntilMidnight,
  getPeriodCards,
  getPeriodXp,
  getPublicDisplayName,
  getVisibleAvatarPhoto,
  normalizeLeaderboardDoc,
  sanitizePhotoDataUrl,
  sortLeaderboardEntries,
  suggestUsernameFromDisplayName,
  validateUsername,
  type LeaderboardProfile,
} from './leaderboardService';

test('MYT date keys anchor accurately to Asia/Kuala_Lumpur (UTC+8)', () => {
  // 2026-06-14T15:59:00Z -> 2026-06-14 23:59 MYT
  const beforeMidnightMyt = new Date('2026-06-14T15:59:00.000Z');
  assert.equal(getMYTDayKey(beforeMidnightMyt), '2026-06-14');
  assert.equal(getMYTMonthKey(beforeMidnightMyt), '2026-06');

  // 2026-06-14T16:00:00Z -> 2026-06-15 00:00 MYT (next day in Malaysia!)
  const atMidnightMyt = new Date('2026-06-14T16:00:00.000Z');
  assert.equal(getMYTDayKey(atMidnightMyt), '2026-06-15');
  assert.equal(getMYTMonthKey(atMidnightMyt), '2026-06');

  // Month boundary: 2026-06-30T16:30:00Z -> 2026-07-01 00:30 MYT
  const monthRolloverMyt = new Date('2026-06-30T16:30:00.000Z');
  assert.equal(getMYTDayKey(monthRolloverMyt), '2026-07-01');
  assert.equal(getMYTMonthKey(monthRolloverMyt), '2026-07');

  const countdown = getMYTTimeUntilMidnight(beforeMidnightMyt);
  assert.equal(countdown.hours, 0);
  assert.equal(countdown.minutes, 1);
  assert.equal(countdown.formatted, '1m');
});

test('validateUsername enforces length, allowed characters, and blocks emails', () => {
  assert.equal(validateUsername('Dr_Aiman').valid, true);
  assert.equal(validateUsername('  Nur   Aisyah 99 ').normalized, 'Nur Aisyah 99');
  assert.equal(validateUsername('  Nur   Aisyah 99 ').valid, true);

  assert.equal(validateUsername('ab').valid, false);
  assert.equal(validateUsername('a'.repeat(21)).valid, false);
  assert.equal(validateUsername('user@gmail.com').valid, false);
  assert.equal(validateUsername('bad<script>').valid, false);
});

test('suggestUsernameFromDisplayName extracts clean first name without email leakage', () => {
  assert.equal(suggestUsernameFromDisplayName('Aiman Hakim'), 'Aiman');
  assert.equal(suggestUsernameFromDisplayName('Dr. Farhana!'), 'Farhana');
  assert.equal(suggestUsernameFromDisplayName('aiman@gmail.com'), '');
  assert.equal(suggestUsernameFromDisplayName('A.B.'), '');
  assert.equal(suggestUsernameFromDisplayName(null), '');
  assert.equal(suggestUsernameFromDisplayName('Siti_Khadijah bint Ali'), 'Siti_Khadijah');
});

test('deriveAnonCode and public display name mask anonymous users deterministically', () => {
  const code1 = deriveAnonCode('uid-alpha-123');
  const code2 = deriveAnonCode('uid-alpha-123');
  assert.equal(code1, code2);
  assert.match(code1, /^[0-9]{4}$/);

  assert.equal(
    getPublicDisplayName({
      username: 'Aiman',
      isAnonymous: true,
      anonCode: code1,
    }),
    `MedChamp #${code1}`
  );
  assert.equal(
    getPublicDisplayName({
      username: 'Aiman',
      isAnonymous: false,
      anonCode: code1,
    }),
    'Aiman'
  );
  assert.equal(
    getAvatarInitials({
      username: 'Nur Aisyah',
      isAnonymous: false,
      anonCode: '4821',
    }),
    'NA'
  );
  assert.equal(
    getAvatarInitials({
      username: 'Nur Aisyah',
      isAnonymous: true,
      anonCode: '4821',
    }),
    '#21'
  );
});

test('computeNextXpStats rolls over daily and monthly counters at MYT boundaries while preserving allTime', () => {
  const day1 = new Date('2026-06-30T10:00:00.000Z'); // 2026-06-30 18:00 MYT
  const first = computeNextXpStats(null, 15, 1, day1);
  assert.equal(first.dayKey, '2026-06-30');
  assert.equal(first.dailyXp, 15);
  assert.equal(first.dailyCards, 1);
  assert.equal(first.monthKey, '2026-06');
  assert.equal(first.monthlyXp, 15);
  assert.equal(first.allTimeXp, 15);

  // Same MYT day, another card
  const sameDay = computeNextXpStats(first, 5, 1, new Date('2026-06-30T14:00:00.000Z'));
  assert.equal(sameDay.dailyXp, 20);
  assert.equal(sameDay.dailyCards, 2);
  assert.equal(sameDay.monthlyXp, 20);
  assert.equal(sameDay.allTimeXp, 20);

  // Next MYT day AND next MYT month (2026-07-01 00:15 MYT)
  const nextMonth = computeNextXpStats(
    sameDay,
    25,
    0,
    new Date('2026-06-30T16:15:00.000Z')
  );
  assert.equal(nextMonth.dayKey, '2026-07-01');
  assert.equal(nextMonth.dailyXp, 25);
  assert.equal(nextMonth.dailyCards, 0);
  assert.equal(nextMonth.monthKey, '2026-07');
  assert.equal(nextMonth.monthlyXp, 25);
  assert.equal(nextMonth.monthlyCards, 0);
  assert.equal(nextMonth.allTimeXp, 45);
  assert.equal(nextMonth.allTimeCards, 2);
});

test('sortLeaderboardEntries filters by MYT period and sorts descending by XP then cards', () => {
  const now = new Date('2026-07-05T04:00:00.000Z'); // 2026-07-05 12:00 MYT
  const entries: LeaderboardProfile[] = [
    {
      uid: 'u1',
      username: 'StaleUser',
      yearTag: 'Year 2',
      avatarColor: '#4F86E8',
      isAnonymous: false,
      anonCode: '1111',
      dayKey: '2026-07-04',
      dailyXp: 500,
      dailyCards: 40,
      monthKey: '2026-07',
      monthlyXp: 500,
      monthlyCards: 40,
      allTimeXp: 900,
      allTimeCards: 70,
      streakDays: 3,
      updatedAt: 1000,
    },
    {
      uid: 'u2',
      username: 'TodayTop',
      yearTag: 'Clinical',
      avatarColor: '#10B981',
      isAnonymous: false,
      anonCode: '2222',
      dayKey: '2026-07-05',
      dailyXp: 120,
      dailyCards: 9,
      monthKey: '2026-07',
      monthlyXp: 300,
      monthlyCards: 25,
      allTimeXp: 400,
      allTimeCards: 35,
      streakDays: 5,
      updatedAt: 2000,
    },
    {
      uid: 'u3',
      username: 'TodaySecond',
      yearTag: 'Year 3',
      avatarColor: '#8B5CF6',
      isAnonymous: true,
      anonCode: '3333',
      dayKey: '2026-07-05',
      dailyXp: 90,
      dailyCards: 6,
      monthKey: '2026-07',
      monthlyXp: 650,
      monthlyCards: 50,
      allTimeXp: 650,
      allTimeCards: 50,
      streakDays: 7,
      updatedAt: 1500,
    },
  ];

  const daily = sortLeaderboardEntries(entries, 'daily', 50, now);
  assert.deepEqual(
    daily.map((e) => e.uid),
    ['u2', 'u3']
  );
  assert.equal(getPeriodXp(entries[0], 'daily', now), 0);
  assert.equal(getPeriodCards(entries[1], 'daily', now), 9);

  const monthly = sortLeaderboardEntries(entries, 'monthly', 50, now);
  assert.deepEqual(
    monthly.map((e) => e.uid),
    ['u3', 'u1', 'u2']
  );

  const allTime = sortLeaderboardEntries(entries, 'allTime', 50, now);
  assert.deepEqual(
    allTime.map((e) => e.uid),
    ['u1', 'u3', 'u2']
  );
});

test('photoDataUrl normalization and getVisibleAvatarPhoto respect privacy and format checks', () => {
  const validPhoto = 'data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=';
  assert.equal(sanitizePhotoDataUrl(validPhoto), validPhoto);
  assert.equal(sanitizePhotoDataUrl('data:image/svg+xml;base64,PHN2Zz4='), undefined);
  assert.equal(sanitizePhotoDataUrl(''), undefined);

  const publicDoc = normalizeLeaderboardDoc('u-photo', {
    username: 'Farhana',
    yearTag: 'Year 3',
    avatarColor: '#4F86E8',
    photoDataUrl: validPhoto,
    isAnonymous: false,
    anonCode: '1234',
  });
  assert.equal(publicDoc.photoDataUrl, validPhoto);
  assert.equal(getVisibleAvatarPhoto(publicDoc), validPhoto);

  const anonDoc = normalizeLeaderboardDoc('u-anon', {
    username: 'Farhana',
    yearTag: 'Year 3',
    avatarColor: '#4F86E8',
    photoDataUrl: validPhoto,
    isAnonymous: true,
    anonCode: '5678',
  });
  assert.equal(anonDoc.photoDataUrl, validPhoto);
  assert.equal(getVisibleAvatarPhoto(anonDoc), undefined);

  const noPhotoDoc = normalizeLeaderboardDoc('u-empty', {
    username: 'Aiman',
    yearTag: 'Year 2',
    avatarColor: '#10B981',
    photoDataUrl: 'data:image/svg+xml;base64,PHN2Zz4=',
    isAnonymous: false,
    anonCode: '9999',
  });
  assert.equal('photoDataUrl' in noPhotoDoc, false);
  assert.equal(getVisibleAvatarPhoto(noPhotoDoc), undefined);
});
