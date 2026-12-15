import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: ac: apply-a-sandhi: rules: length', (t) => {
    t.equal(rules().length, 28);
    t.end();
});

test('chandra: prakriya: ac: apply-a-sandhi: contains a + i = e', (t) => {
    t.ok(hasRule(rules(), {
        first: 'a',
        second: 'i',
        result: 'e',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-a-sandhi: contains A + u = o', (t) => {
    t.ok(hasRule(rules(), {
        first: 'A',
        second: 'u',
        result: 'o',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-a-sandhi: contains a + f = ar', (t) => {
    t.ok(hasRule(rules(), {
        first: 'a',
        second: 'f',
        result: 'ar',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-a-sandhi: contains a + e = E', (t) => {
    t.ok(hasRule(rules(), {
        first: 'a',
        second: 'e',
        result: 'E',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-a-sandhi: report', (t) => {
    const result = report();
    const expected = 'ād guṇaḥ / vṛddhir eci (6.1.87–6.1.91): a/A + vowel';
    
    t.equal(result, expected);
    t.end();
});
