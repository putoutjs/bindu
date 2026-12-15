import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: ac: apply-ik-sandhi: rules: length', (t) => {
    t.equal(rules().length, 84);
    t.end();
});

test('chandra: prakriya: ac: apply-ik-sandhi: contains i + i = I', (t) => {
    t.ok(hasRule(rules(), {
        first: 'i',
        second: 'i',
        result: 'I',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-ik-sandhi: contains i + a = y a', (t) => {
    t.ok(hasRule(rules(), {
        first: 'i',
        second: 'a',
        result: 'y a',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-ik-sandhi: contains u + a = v a', (t) => {
    t.ok(hasRule(rules(), {
        first: 'u',
        second: 'a',
        result: 'v a',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-ik-sandhi: report', (t) => {
    const result = report();
    const expected = 'iko yaṇ aci (6.1.77), savarṇa-dīrgha (6.1.101): i/I/u/U/f/F + vowel';
    
    t.equal(result, expected);
    t.end();
});
