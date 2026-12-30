import test from 'node:test';
import assert from 'node:assert';

// task.ts calls Task.init() at module scope which requires an ETL environment,
// so these must be set before the dynamic import below
process.env.ETL_API = process.env.ETL_API || 'http://localhost:5001';
process.env.ETL_LAYER = process.env.ETL_LAYER || '1';
process.env.ETL_TOKEN = process.env.ETL_TOKEN || 'etl.test-token';

const { trackProperties } = await import('../task.js');

test('unavailable course and speed are left out', () => {
    assert.deepEqual(trackProperties(undefined, undefined), {});
    assert.deepEqual(trackProperties(null, null), {});
    assert.deepEqual(trackProperties(360, 102.3), {});
});

test('a course of due north and a speed of 0 are kept', () => {
    assert.deepEqual(trackProperties(0, 0), { course: 0, speed: 0 });
});

test('speed is converted from knots to m/s', () => {
    assert.deepEqual(trackProperties(90, 10), { course: 90, speed: 5.14444 });
});
