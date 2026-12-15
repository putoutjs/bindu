import {test} from 'supertape';
import {mappers, rules} from './index.js';

test('chandra: prakriya: ac: rules: length', (t) => {
    t.equal(rules().length, 159);
    t.end();
});

test('chandra: prakriya: ac: mappers', (t) => {
    const result = Object.keys(mappers);
    const expected = [
        'apply-a-sandhi',
        'apply-ik-sandhi',
        'apply-ec-sandhi',
        'apply-c-doubling',
    ];
    
    t.deepEqual(result, expected);
    t.end();
});
