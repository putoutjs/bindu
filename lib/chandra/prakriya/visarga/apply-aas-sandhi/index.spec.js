import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: visarga: apply-aas-sandhi: rules: length', (t) => {
    t.equal(rules().length, 47);
    t.end();
});

test('chandra: prakriya: visarga: apply-aas-sandhi: contains As + i = A i', (t) => {
    t.ok(hasRule(rules(), {
        first: 'As',
        second: 'i',
        result: 'A i',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-aas-sandhi: contains As + g = A g', (t) => {
    t.ok(hasRule(rules(), {
        first: 'As',
        second: 'g',
        result: 'A g',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-aas-sandhi: contains As + k = AH k', (t) => {
    t.ok(hasRule(rules(), {
        first: 'As',
        second: 'k',
        result: 'AH k',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-aas-sandhi: report', (t) => {
    const result = report();
    const expected = 'visarga sandhi after a long "As"';
    
    t.equal(result, expected);
    t.end();
});
