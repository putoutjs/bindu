import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: ac: apply-c-doubling: rules: length', (t) => {
    t.equal(rules().length, 5);
    t.end();
});

test('chandra: prakriya: ac: apply-c-doubling: contains a + C = a cC', (t) => {
    t.ok(hasRule(rules(), {
        first: 'a',
        second: 'C',
        result: 'a cC',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-c-doubling: report', (t) => {
    const result = report();
    const expected = 'vowel + c/C doubling before a following c (chatva-adjacent minor rule)';
    
    t.equal(result, expected);
    t.end();
});
