import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBRLParts,
  formatCountdownLabel,
  getDaysUntilNextEaster,
  getEasterDate,
} from './easter';

test('getEasterDate calculates accurate Gregorian Easter dates', () => {
  const easter2026 = getEasterDate(2026);
  assert.equal(easter2026.toISOString().slice(0, 10), '2026-04-05');

  const easter2027 = getEasterDate(2027);
  assert.equal(easter2027.toISOString().slice(0, 10), '2027-03-28');

  const easter2028 = getEasterDate(2028);
  assert.equal(easter2028.toISOString().slice(0, 10), '2028-04-16');
});

test('getDaysUntilNextEaster matches 95 days on 2026-12-23', () => {
  const ref = new Date(2026, 11, 23); // Dec 23, 2026
  assert.equal(getDaysUntilNextEaster(ref), 95);
});

test('getDaysUntilNextEaster returns 0 on Easter Sunday itself', () => {
  const easterDay = new Date(2027, 2, 28); // Mar 28, 2027
  assert.equal(getDaysUntilNextEaster(easterDay), 0);
});

test('formatCountdownLabel handles singular, plural, and Easter day', () => {
  assert.deepEqual(formatCountdownLabel(95), {
    prefix: 'FALTAM',
    highlight: '95 DIAS',
    suffix: 'PARA A PÁSCOA!',
  });
  assert.deepEqual(formatCountdownLabel(1), {
    prefix: 'FALTA',
    highlight: '1 DIA',
    suffix: 'PARA A PÁSCOA!',
  });
  assert.deepEqual(formatCountdownLabel(0), {
    prefix: 'A',
    highlight: 'PÁSCOA',
    suffix: 'É HOJE!',
  });
});

test('formatBRLParts splits integer and decimal comma parts', () => {
  assert.deepEqual(formatBRLParts(10), { integer: '10', decimals: ',00' });
  assert.deepEqual(formatBRLParts(29.9), { integer: '29', decimals: ',90' });
});
