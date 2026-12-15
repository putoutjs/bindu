import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: ac: apply-ec-sandhi: rules: length', (t) => {
    t.equal(rules().length, 42);
    t.end();
});

test('chandra: prakriya: ac: apply-ec-sandhi: contains e + a = avagraha', (t) => {
    t.ok(hasRule(rules(), {
        first: 'e',
        second: 'a',
        result: `e '`,
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-ec-sandhi: contains e + i = ay i', (t) => {
    t.ok(hasRule(rules(), {
        first: 'e',
        second: 'i',
        result: 'ay i',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-ec-sandhi: contains E + a = Ay a', (t) => {
    t.ok(hasRule(rules(), {
        first: 'E',
        second: 'a',
        result: 'Ay a',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-ec-sandhi: contains O + a = Av a', (t) => {
    t.ok(hasRule(rules(), {
        first: 'O',
        second: 'a',
        result: 'Av a',
    }));
    t.end();
});

test('chandra: prakriya: ac: apply-ec-sandhi: report', (t) => {
    const result = report();
    
    t.equal(result, `eco'yavāyāvaḥ (6.1.78) + eṅaḥ padāntād ati exception (6.1.109): e/E/O + vowel`);
    t.end();
});
