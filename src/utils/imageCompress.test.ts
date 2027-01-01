import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROFILE_PHOTO_MAX_CHARS,
  computeCenterSquareCrop,
  estimateBase64DataUrlBytes,
  isValidProfilePhotoDataUrl,
} from './imageCompress';

test('computeCenterSquareCrop returns centered square bounds for landscape, portrait, and square images', () => {
  assert.deepEqual(computeCenterSquareCrop(1200, 800), {
    sx: 200,
    sy: 0,
    side: 800,
  });
  assert.deepEqual(computeCenterSquareCrop(600, 1000), {
    sx: 0,
    sy: 200,
    side: 600,
  });
  assert.deepEqual(computeCenterSquareCrop(512, 512), {
    sx: 0,
    sy: 0,
    side: 512,
  });
});

test('estimateBase64DataUrlBytes accurately accounts for base64 padding', () => {
  // "hello" -> "aGVsbG8=" (5 bytes)
  assert.equal(estimateBase64DataUrlBytes('data:image/webp;base64,aGVsbG8='), 5);
  // "abcd" -> "YWJjZA==" (4 bytes)
  assert.equal(estimateBase64DataUrlBytes('data:image/jpeg;base64,YWJjZA=='), 4);
  // "abc" -> "YWJj" (3 bytes)
  assert.equal(estimateBase64DataUrlBytes('data:image/webp;base64,YWJj'), 3);
  assert.equal(estimateBase64DataUrlBytes('data:image/webp;base64,'), 0);
});

test('isValidProfilePhotoDataUrl accepts compressed jpeg/webp data URLs and rejects unsafe or oversized inputs', () => {
  assert.equal(
    isValidProfilePhotoDataUrl('data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA='),
    true
  );
  assert.equal(
    isValidProfilePhotoDataUrl('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2w=='),
    true
  );

  // Reject SVG, PNG, arbitrary URLs, empty strings, and oversized payloads
  assert.equal(isValidProfilePhotoDataUrl('data:image/svg+xml;base64,PHN2Zz4='), false);
  assert.equal(isValidProfilePhotoDataUrl('data:image/png;base64,iVBORw0KGgo='), false);
  assert.equal(isValidProfilePhotoDataUrl('https://example.com/photo.jpg'), false);
  assert.equal(isValidProfilePhotoDataUrl(''), false);
  assert.equal(isValidProfilePhotoDataUrl(null), false);

  const oversized = `data:image/jpeg;base64,${'A'.repeat(PROFILE_PHOTO_MAX_CHARS)}`;
  assert.equal(isValidProfilePhotoDataUrl(oversized), false);
});
