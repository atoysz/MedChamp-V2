import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOUNDER_EXPIRES_AT,
  OWNER_EMAIL,
  PRICING_PLANS,
  buildWhatsAppActivationUrl,
  computeExtendedExpiresAt,
  createFounderSubscription,
  formatMytExpiryDate,
  getPlanDisplayLabel,
  isOwnerEmail,
  isWithinJanuary2027MYT,
  resolveSubscriptionState,
} from './subscriptionService';

test('isOwnerEmail grants founder check exclusively to adamummi12@gmail.com (case-insensitive)', () => {
  assert.equal(isOwnerEmail(OWNER_EMAIL), true);
  assert.equal(isOwnerEmail('  AdamUmmi12@GMAIL.com  '), true);
  assert.equal(isOwnerEmail('student@gmail.com'), false);
  assert.equal(isOwnerEmail(''), false);
  assert.equal(isOwnerEmail(null), false);
  assert.equal(isOwnerEmail(undefined), false);
});

test('isWithinJanuary2027MYT enforces exact Malaysia Time (UTC+8) boundaries', () => {
  // 2026-12-31 23:59:59 MYT
  assert.equal(isWithinJanuary2027MYT(new Date('2026-12-31T15:59:59.000Z')), false);
  // 2027-01-01 00:00:00 MYT
  assert.equal(isWithinJanuary2027MYT(new Date('2026-12-31T16:00:00.000Z')), true);
  // 2027-01-15 12:00:00 MYT
  assert.equal(isWithinJanuary2027MYT(new Date('2027-01-15T04:00:00.000Z')), true);
  // 2027-01-31 23:59:59 MYT
  assert.equal(isWithinJanuary2027MYT(new Date('2027-01-31T15:59:59.000Z')), true);
  // 2027-02-01 00:00:00 MYT
  assert.equal(isWithinJanuary2027MYT(new Date('2027-01-31T16:00:00.000Z')), false);
});

test('resolveSubscriptionState handles founder bypass, active/expired trials, and paid plans', () => {
  const now = new Date('2027-01-10T00:00:00.000Z');

  // Founder bypass even if doc says expired
  const founder = resolveSubscriptionState(
    {
      uid: 'owner-1',
      email: 'AdamUmmi12@gmail.com',
      plan: 'expired',
      status: 'expired',
      startedAt: '2026-01-01T00:00:00.000Z',
      expiresAt: '2026-01-02T00:00:00.000Z',
    },
    now
  );
  assert.equal(founder.plan, 'founder');
  assert.equal(founder.status, 'active');
  assert.equal(founder.isActive, true);
  assert.equal(founder.isFounder, true);
  assert.equal(founder.isTrial, false);

  const directFounder = createFounderSubscription('owner-1', OWNER_EMAIL, 'Admin', now);
  assert.equal(directFounder.expiresAt, FOUNDER_EXPIRES_AT);
  assert.equal(formatMytExpiryDate(directFounder.expiresAt), 'Lifetime');

  // Active 30-day jan_trial
  const activeTrial = resolveSubscriptionState(
    {
      uid: 'u1',
      email: 'student@uitm.edu.my',
      plan: 'jan_trial',
      status: 'active',
      startedAt: '2027-01-01T00:00:00.000Z',
      expiresAt: '2027-01-31T00:00:00.000Z',
    },
    now
  );
  assert.equal(activeTrial.isActive, true);
  assert.equal(activeTrial.isTrial, true);
  assert.equal(activeTrial.daysRemaining, 21);

  // Expired jan_trial
  const expiredTrial = resolveSubscriptionState(
    {
      uid: 'u2',
      email: 'student2@uitm.edu.my',
      plan: 'jan_trial',
      status: 'active',
      startedAt: '2027-01-01T00:00:00.000Z',
      expiresAt: '2027-01-09T00:00:00.000Z',
    },
    now
  );
  assert.equal(expiredTrial.isActive, false);
  assert.equal(expiredTrial.status, 'expired');
  assert.equal(expiredTrial.daysRemaining, 0);

  // Expired post-Jan signup
  const postJan = resolveSubscriptionState(
    {
      uid: 'u3',
      email: 'late@uitm.edu.my',
      plan: 'expired',
      status: 'expired',
      startedAt: '2027-02-01T00:00:00.000Z',
      expiresAt: '2027-02-01T00:00:00.000Z',
    },
    new Date('2027-02-02T00:00:00.000Z')
  );
  assert.equal(postJan.isActive, false);
  assert.equal(postJan.plan, 'expired');
  assert.equal(postJan.daysRemaining, 0);
});

test('computeExtendedExpiresAt stacks days from max(now, currentExpiresAt)', () => {
  const now = new Date('2027-01-10T00:00:00.000Z');

  // Expired doc -> extends from now
  const fromExpired = computeExtendedExpiresAt('2027-01-01T00:00:00.000Z', 30, now);
  assert.equal(fromExpired, '2027-02-09T00:00:00.000Z');

  // Active doc -> stacks onto existing expiry
  const fromActive = computeExtendedExpiresAt('2027-01-20T00:00:00.000Z', 180, now);
  const expectedSemester = new Date(
    new Date('2027-01-20T00:00:00.000Z').getTime() + 180 * 86_400_000
  ).toISOString();
  assert.equal(fromActive, expectedSemester);

  // Yearly from now
  const yearly = computeExtendedExpiresAt(null, 365, now);
  const expectedYearly = new Date(now.getTime() + 365 * 86_400_000).toISOString();
  assert.equal(yearly, expectedYearly);
});

test('PRICING_PLANS and WhatsApp activation URL match RM 3 / RM 15 / RM 25 specs', () => {
  assert.equal(PRICING_PLANS.length, 3);
  assert.equal(PRICING_PLANS[0].priceLabel, 'RM 3');
  assert.equal(PRICING_PLANS[1].priceLabel, 'RM 15');
  assert.equal(PRICING_PLANS[1].featured, true);
  assert.equal(PRICING_PLANS[1].highlightBadge, 'Most Popular for Med Students');
  assert.equal(PRICING_PLANS[2].priceLabel, 'RM 25');

  const url = buildWhatsAppActivationUrl('Semester Pass', 'RM 15', 'ali@uitm.edu.my');
  assert.ok(url.startsWith('https://wa.me/60143628397?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(
    decoded,
    "Hi! I'd like to activate MedChamp Semester Pass (RM 15) for my account: ali@uitm.edu.my"
  );

  assert.equal(getPlanDisplayLabel('jan_trial'), 'January Launch Free Trial');
  assert.equal(getPlanDisplayLabel('monthly'), 'Monthly Pro');
  assert.equal(getPlanDisplayLabel('semester'), 'Semester Pass');
  assert.equal(getPlanDisplayLabel('yearly'), 'Yearly Pass');
  assert.equal(getPlanDisplayLabel('founder'), 'Founder');
});
