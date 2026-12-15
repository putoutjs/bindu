import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: visarga: apply-as-sandhi: rules: length', (t) => {
    t.equal(rules().length, 47);
    t.end();
});

test('chandra: prakriya: visarga: apply-as-sandhi: contains as + a = avagraha', (t) => {
    t.ok(hasRule(rules(), {
        first: 'as',
        second: 'a',
        result: `o '`,
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-as-sandhi: contains as + i = a i', (t) => {
    t.ok(hasRule(rules(), {
        first: 'as',
        second: 'i',
        result: 'a i',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-as-sandhi: contains as + g = o g', (t) => {
    t.ok(hasRule(rules(), {
        first: 'as',
        second: 'g',
        result: 'o g',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-as-sandhi: contains as + S = aS S', (t) => {
    t.ok(hasRule(rules(), {
        first: 'as',
        second: 'S',
        result: 'aS S',
    }));
    t.end();
});

test('chandra: prakriya: visarga: apply-as-sandhi: report', (t) => {
    const result = report();
    const expected = 'visarga sandhi after a short "as" (8.3.17/8.2.66 family)';
    
    t.equal(result, expected);
    t.end();
});
