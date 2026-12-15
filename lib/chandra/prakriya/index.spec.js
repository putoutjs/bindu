import {test} from 'supertape';
import {generateRules} from './index.js';
import {rules as acRules} from './ac/index.js';
import {rules as visargaRules} from './visarga/index.js';
import {rules as halRules} from './hal/index.js';

const hasAll = (rules, family) => family.every((a) => {
    for (const b of rules) {
        if (b.first === a.first && b.second === a.second && b.result === a.result)
            return true;
    }
    
    return false;
});

test('chandra: prakriya: generateRules: length', (t) => {
    const expected = acRules().length + visargaRules().length + halRules().length;
    
    t.equal(generateRules().length, expected);
    t.end();
});

test('chandra: prakriya: generateRules: ac', (t) => {
    t.ok(hasAll(generateRules(), acRules()));
    t.end();
});

test('chandra: prakriya: generateRules: visarga', (t) => {
    t.ok(hasAll(generateRules(), visargaRules()));
    t.end();
});

test('chandra: prakriya: generateRules: hal', (t) => {
    t.ok(hasAll(generateRules(), halRules()));
    t.end();
});
