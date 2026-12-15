import {test} from 'supertape';
import {report, rules} from './index.js';

const hasRule = (a, {first, second, result}) => {
    for (const b of a) {
        if (b.first === first && b.second === second && b.result === result)
            return true;
    }
    
    return false;
};

test('chandra: prakriya: hal: apply-m-sandhi: contains m + k = N k', (t) => {
    t.ok(hasRule(rules(), {
        first: 'm',
        second: 'k',
        result: 'N k',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: contains m + c = Y c', (t) => {
    t.ok(hasRule(rules(), {
        first: 'm',
        second: 'c',
        result: 'Y c',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: contains m + w = R w', (t) => {
    t.ok(hasRule(rules(), {
        first: 'm',
        second: 'w',
        result: 'R w',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: contains m + t = n t', (t) => {
    t.ok(hasRule(rules(), {
        first: 'm',
        second: 't',
        result: 'n t',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: contains m + p = m p', (t) => {
    t.ok(hasRule(rules(), {
        first: 'm',
        second: 'p',
        result: 'm p',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: contains m + t = M t', (t) => {
    t.ok(hasRule(rules(), {
        first: 'm',
        second: 't',
        result: 'M t',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: contains m + y = M y', (t) => {
    t.ok(hasRule(rules(), {
        first: 'm',
        second: 'y',
        result: 'M y',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: no rule m + y = Y y', (t) => {
    t.notOk(hasRule(rules(), {
        first: 'm',
        second: 'y',
        result: 'Y y',
    }));
    t.end();
});

test('chandra: prakriya: hal: apply-m-sandhi: report', (t) => {
    const result = report();
    const expected = 'anusvāra + homorganic-nasal parasavarṇa (8.4.58)';
    
    t.equal(result, expected);
    t.end();
});
