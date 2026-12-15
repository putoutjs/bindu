import {test} from 'supertape';
import {mappers, rules} from './index.js';
import * as applyTSandhi from './apply-t-sandhi/index.js';
import * as applyNSandhi from './apply-n-sandhi/index.js';
import * as applyMSandhi from './apply-m-sandhi/index.js';
import * as applyOtherConsSandhi from './apply-other-cons-sandhi/index.js';

test('chandra: prakriya: hal: rules: length', (t) => {
    const expected = applyTSandhi.rules().length +
        applyNSandhi.rules().length +
        applyMSandhi.rules().length +
        applyOtherConsSandhi.rules().length;
    
    t.equal(rules().length, expected);
    t.end();
});

test('chandra: prakriya: hal: mappers', (t) => {
    const result = Object.keys(mappers);
    const expected = [
        'apply-t-sandhi',
        'apply-n-sandhi',
        'apply-m-sandhi',
        'apply-other-cons-sandhi',
    ];
    
    t.deepEqual(result, expected);
    t.end();
});
