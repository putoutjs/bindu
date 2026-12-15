import {test} from 'supertape';
import {mappers, rules} from './index.js';
import * as applyAsSandhi from './apply-as-sandhi/index.js';
import * as applyAasSandhi from './apply-aas-sandhi/index.js';
import * as applyOtherSSandhi from './apply-other-s-sandhi/index.js';
import * as applySElision from './apply-s-elision/index.js';

test('chandra: prakriya: visarga: rules: length', (t) => {
    const expected = applyAsSandhi.rules().length +
        applyAasSandhi.rules().length +
        applyOtherSSandhi.rules().length +
        applySElision.rules().length;
    
    t.equal(rules().length, expected);
    t.end();
});

test('chandra: prakriya: visarga: mappers', (t) => {
    const result = Object.keys(mappers);
    const expected = [
        'apply-as-sandhi',
        'apply-aas-sandhi',
        'apply-other-s-sandhi',
        'apply-s-elision',
    ];
    
    t.deepEqual(result, expected);
    t.end();
});
