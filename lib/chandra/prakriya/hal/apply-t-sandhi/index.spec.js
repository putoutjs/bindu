import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: hal: apply-t-sandhi: contains t + a = d a', (t) => {
    t.ok(hasRule(rules(), {
        first: 't',
        second: 'a',
        result: 'd a',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-t-sandhi: contains t + S = c C', (t) => {
    t.ok(hasRule(rules(), {
        first: 't',
        second: 'S',
        result: 'c C',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-t-sandhi: contains t + h = d D', (t) => {
    t.ok(hasRule(rules(), {
        first: 't',
        second: 'h',
        result: 'd D',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-t-sandhi: contains t + n = n n', (t) => {
    t.ok(hasRule(rules(), {
        first: 't',
        second: 'n',
        result: 'n n',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-t-sandhi: contains t + c = c c', (t) => {
    t.ok(hasRule(rules(), {
        first: 't',
        second: 'c',
        result: 'c c',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-t-sandhi: contains t + y = d y', (t) => {
    t.ok(hasRule(rules(), {
        first: 't',
        second: 'y',
        result: 'd y',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-t-sandhi: report', (t) => {
    const result = report();
    const expected = 'word-final "t" sandhi (8.4.40, 8.4.60, 8.4.41, jaśtva/anunāsika families)';
    
    t.equal(result, expected);
    t.end();
});
