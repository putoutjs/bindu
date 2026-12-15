import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: visarga: apply-other-s-sandhi: contains us + a = ur a', (t) => {
    t.ok(hasRule(rules(), {
        first: 'us',
        second: 'a',
        result: 'ur a',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-other-s-sandhi: contains ur + r = U r', (t) => {
    t.ok(hasRule(rules(), {
        first: 'ur',
        second: 'r',
        result: 'U r',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-other-s-sandhi: contains us + p = uH p', (t) => {
    t.ok(hasRule(rules(), {
        first: 'us',
        second: 'p',
        result: 'uH p',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-other-s-sandhi: no first as/As', (t) => {
    const [as, aas] = [
        'as',
        'As',
    ];
    
    const result = rules().filter(({first}) => first === as || first === aas);
    const expected = [];
    
    t.deepEqual(result, expected);
    t.end();
});

test('chandra: prakriya: visarga: apply-other-s-sandhi: report', (t) => {
    const result = report();
    const expected = 'visarga sandhi after any other vowel + r/s (non-"as"/"As" finals)';
    
    t.equal(result, expected);
    t.end();
});
