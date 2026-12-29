import assert from 'node:assert/strict';
import { test } from 'node:test';
import { euros } from '../src/pages.ts';

test('360 centimes s’écrivent 3,60 €', () => {
  assert.equal(euros(360), '3,60 €');
  assert.equal(euros(1400), '14,00 €');
  assert.equal(euros(112740), '1 127,40 €');
});
