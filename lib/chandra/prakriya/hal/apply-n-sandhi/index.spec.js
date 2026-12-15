import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

const hasPair = (a, first, second) => {
    for (const b of a) {
        if (b.first === first && b.second === second)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: hal: apply-n-sandhi: contains an + a = ann a', (t) => {
    t.ok(hasRule(rules(), {
        first: 'an',
        second: 'a',
        result: 'ann a',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-n-sandhi: contains n + j = Y j', (t) => {
    t.ok(hasRule(rules(), {
        first: 'n',
        second: 'j',
        result: 'Y j',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-n-sandhi: contains n + S = Y S', (t) => {
    t.ok(hasRule(rules(), {
        first: 'n',
        second: 'S',
        result: 'Y S',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-n-sandhi: contains n + l = Ml l', (t) => {
    t.ok(hasRule(rules(), {
        first: 'n',
        second: 'l',
        result: 'Ml l',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-n-sandhi: contains n + m = n m', (t) => {
    t.ok(hasRule(rules(), {
        first: 'n',
        second: 'm',
        result: 'n m',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-n-sandhi: no rule n + h', (t) => {
    t.notOk(hasPair(rules(), 'n', 'h'));
    t.end();
});

test('chandra: prakriya: hal: apply-n-sandhi: report', (t) => {
    const result = report();
    const expected = 'word-final "n" sandhi, including the "an"/"in" nasal-doubling cases';
    
    t.equal(result, expected);
    t.end();
});
