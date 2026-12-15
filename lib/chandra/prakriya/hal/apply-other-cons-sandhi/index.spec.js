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

test('chandra: prakriya: hal: apply-other-cons-sandhi: contains k + g = g g', (t) => {
    t.ok(hasRule(rules(), {
        first: 'k',
        second: 'g',
        result: 'g g',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-other-cons-sandhi: contains k + n = N n', (t) => {
    t.ok(hasRule(rules(), {
        first: 'k',
        second: 'n',
        result: 'N n',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-other-cons-sandhi: contains k + h = g G', (t) => {
    t.ok(hasRule(rules(), {
        first: 'k',
        second: 'h',
        result: 'g G',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-other-cons-sandhi: contains w + d = q d', (t) => {
    t.ok(hasRule(rules(), {
        first: 'w',
        second: 'd',
        result: 'q d',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-other-cons-sandhi: contains p + b = b b', (t) => {
    t.ok(hasRule(rules(), {
        first: 'p',
        second: 'b',
        result: 'b b',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-other-cons-sandhi: no rule k + k', (t) => {
    t.notOk(hasPair(rules(), 'k', 'k'));
    t.end();
});

test('chandra: prakriya: hal: apply-other-cons-sandhi: report', (t) => {
    const result = report();
    const expected = 'jaśtva (8.2.39): word-final k/w/p voice/nasalize before a voiced sound';
    
    t.equal(result, expected);
    t.end();
});
