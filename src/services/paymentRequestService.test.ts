import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeReceiptTargetDimensions,
  getPlanAmountMYR,
  getPlanDurationDays,
  isValidReceiptDataUrl,
  normalizePaymentRequestDoc,
  sortPaymentRequestsNewestFirst,
} from './paymentRequestService';

test('getPlanAmountMYR and getPlanDurationDays match RM 3 / RM 15 / RM 25 specs', () => {
  assert.equal(getPlanAmountMYR('monthly'), 3);
  assert.equal(getPlanAmountMYR('semester'), 15);
  assert.equal(getPlanAmountMYR('yearly'), 25);

  assert.equal(getPlanDurationDays('monthly'), 30);
  assert.equal(getPlanDurationDays('semester'), 180);
  assert.equal(getPlanDurationDays('yearly'), 365);
});

test('computeReceiptTargetDimensions keeps max dimension <= 900px without upscaling', () => {
  assert.deepEqual(computeReceiptTargetDimensions(600, 800, 900), {
    width: 600,
    height: 800,
  });
  assert.deepEqual(computeReceiptTargetDimensions(1800, 900, 900), {
    width: 900,
    height: 450,
  });
  assert.deepEqual(computeReceiptTargetDimensions(1080, 2400, 900), {
    width: 405,
    height: 900,
  });
});

test('isValidReceiptDataUrl validates compressed JPEG/WebP data URLs', () => {
  const validJpeg = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/';
  assert.equal(isValidReceiptDataUrl(validJpeg), true);
  assert.equal(isValidReceiptDataUrl('data:image/svg+xml;base64,PHN2Zz4='), false);
  assert.equal(isValidReceiptDataUrl('https://evil.example/img.jpg'), false);
  assert.equal(isValidReceiptDataUrl(''), false);
});

test('normalizePaymentRequestDoc and sortPaymentRequestsNewestFirst order correctly', () => {
  const older = normalizePaymentRequestDoc('req-1', {
    uid: 'u1',
    email: 'a@uitm.edu.my',
    plan: 'monthly',
    amountMYR: 3,
    receiptDataUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRg==',
    status: 'approved',
    createdAt: '2027-01-01T10:00:00.000Z',
    reviewedAt: '2027-01-01T10:15:00.000Z',
  });
  const newer = normalizePaymentRequestDoc('req-2', {
    uid: 'u2',
    email: 'b@uitm.edu.my',
    username: 'Aiman',
    plan: 'semester',
    amountMYR: 15,
    receiptDataUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRg==',
    referenceNote: 'MAE · Ref 8888',
    status: 'pending',
    createdAt: '2027-01-02T09:00:00.000Z',
    reviewedAt: null,
  });

  const sorted = sortPaymentRequestsNewestFirst([older, newer]);
  assert.equal(sorted[0].id, 'req-2');
  assert.equal(sorted[0].referenceNote, 'MAE · Ref 8888');
  assert.equal(sorted[0].reviewedAtIso, null);
  assert.equal(sorted[1].id, 'req-1');
  assert.equal(sorted[1].status, 'approved');
});
