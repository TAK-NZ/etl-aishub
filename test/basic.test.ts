import test from 'node:test';
import assert from 'node:assert';
import { SchemaType, DataFlowType } from '@tak-ps/etl';

// task.ts calls Task.init() at module scope which requires an ETL environment,
// so these must be set before the dynamic import below
process.env.ETL_API = process.env.ETL_API || 'http://localhost:5001';
process.env.ETL_LAYER = process.env.ETL_LAYER || '1';
process.env.ETL_TOKEN = process.env.ETL_TOKEN || 'etl.test-token';

const { default: Task } = await import('../task.js');

test('Task static config', () => {
    assert.equal(Task.name, 'etl-aishub');
    assert.deepEqual(Task.flow, [DataFlowType.Incoming]);
});

test('Incoming Input schema', async () => {
    const task = await Task.init();
    const schema = await task.schema(SchemaType.Input, DataFlowType.Incoming);

    assert.equal(schema.type, 'object');
    for (const key of [
        'API_KEY',
        'BOUNDING_BOX',
        'API_URL',
        'MAX_VESSEL_AGE_MINUTES',
        'HOME_FLAG',
        'VESSEL_OVERRIDES',
        'DEBUG'
    ]) {
        assert.ok(schema.properties[key], `Env schema missing property: ${key}`);
    }
    assert.equal(schema.properties.MAX_VESSEL_AGE_MINUTES.default, 60);
    assert.equal(schema.properties.API_URL.default, 'https://data.aishub.net/ws.php');
});

test('VESSEL_OVERRIDES icon has the icon picker hint', async () => {
    const task = await Task.init();
    const schema = await task.schema(SchemaType.Input, DataFlowType.Incoming);
    const overrides = schema.properties.VESSEL_OVERRIDES;
    assert.equal(overrides.type, 'array');
    // CloudTAK shows the icon picker for a property with this hint, and a plain text box without it
    assert.equal(overrides.items.properties.icon['@widget'], 'icon');
    assert.equal(overrides.items.properties.CoT['@widget'], undefined);
    assert.equal(overrides.items.properties.comments['@widget'], undefined);
});
test('Incoming Output schema', async () => {
    const task = await Task.init();
    const schema = await task.schema(SchemaType.Output, DataFlowType.Incoming);

    assert.equal(schema.type, 'object');
    for (const key of [
        'MMSI',
        'TIME',
        'LONGITUDE',
        'LATITUDE',
        'NAME',
        'TYPE'
    ]) {
        assert.ok(schema.properties[key], `Output schema missing property: ${key}`);
    }
});
