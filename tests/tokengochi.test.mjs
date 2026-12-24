import { expect, test } from 'bun:test';
import { jumpThresholds } from '../src/components/followJournal';

test('leaves the photo before it scrolls away on a tall phone', () => {
  expect(jumpThresholds(500, 422, 280)).toEqual([248]);
});

test('waits half a screen between hops and leaves the final jump for the footer', () => {
  expect(jumpThresholds(1600, 400, 450)).toEqual([400, 800, 1200]);
});

test('skips intermediate hops on a short page', () => {
  expect(jumpThresholds(200, 400, 450)).toEqual([]);
});

test('keeps the last perch in view until the footer on a compact phone', () => {
  const end = 674;
  const step = 320;
  const stops = jumpThresholds(end, step, 280);
  expect(end - stops.at(-1)).toBeLessThan(step * 1.09);
});
