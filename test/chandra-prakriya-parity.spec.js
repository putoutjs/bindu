import {readFileSync} from 'node:fs';
import {test} from 'supertape';
import {generateRules} from '../lib/chandra/prakriya/index.js';

const snapshot = JSON.parse(readFileSync(new URL('./fixture/chandra-prakriya.json', import.meta.url), 'utf8'));

test('chandra: prakriya: parity: length', (t) => {
    t.equal(generateRules().length, 1486);
    t.end();
});

test('chandra: prakriya: parity: snapshot', (t) => {
    const result = JSON.stringify(generateRules());
    const expected = JSON.stringify(snapshot);
    
    t.equal(result, expected);
    t.end();
});
