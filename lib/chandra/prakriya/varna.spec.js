import {test} from 'supertape';
import {tryCatch} from 'try-catch';
import {
    toDirgha,
    GUNA_VRIDDHI,
    isSavarnaAc,
    ruKhar,
    isGhoshavat,
    homorganicOf,
    toYan,
    add,
} from '#varna';

test('bindu: chandra: varna: GUNA_VRIDDHI: i', (t) => {
    const result = GUNA_VRIDDHI.i;
    
    t.equal(result, 'e');
    t.end();
});

test('bindu: chandra: varna: GUNA_VRIDDHI: e', (t) => {
    const result = GUNA_VRIDDHI.e;
    
    t.equal(result, 'E');
    t.end();
});

test('bindu: chandra: varna: GUNA_VRIDDHI: a', (t) => {
    const result = GUNA_VRIDDHI.a;
    
    t.equal(result, 'A');
    t.end();
});

test('bindu: chandra: varna: GUNA_VRIDDHI: X (vocalic l, long)', (t) => {
    const result = GUNA_VRIDDHI.X;
    
    t.equal(result, 'al');
    t.end();
});

test('bindu: chandra: varna: toDirgha: i', (t) => {
    const result = toDirgha('i');
    
    t.equal(result, 'I');
    t.end();
});

test('bindu: chandra: varna: toDirgha: x (scoped override over #pratyahara)', (t) => {
    const result = toDirgha('x');
    
    t.equal(result, 'X');
    t.end();
});

test('bindu: chandra: varna: toDirgha: e (eca vowel, identity)', (t) => {
    const result = toDirgha('e');
    
    t.equal(result, 'e');
    t.end();
});

test('bindu: chandra: varna: toDirgha: E (eca vowel, identity)', (t) => {
    const result = toDirgha('E');
    
    t.equal(result, 'E');
    t.end();
});

test('bindu: chandra: varna: toDirgha: o (eca vowel, identity)', (t) => {
    const result = toDirgha('o');
    
    t.equal(result, 'o');
    t.end();
});

test('bindu: chandra: varna: toDirgha: O (eca vowel, identity)', (t) => {
    const result = toDirgha('O');
    
    t.equal(result, 'O');
    t.end();
});

test('bindu: chandra: varna: toDirgha: throws on non-vowel', (t) => {
    const [error] = tryCatch(toDirgha, 'k');
    
    t.equal(error.message, 'Received non-vowel: k');
    t.end();
});

test('bindu: chandra: varna: toYan: u', (t) => {
    const result = toYan('u');
    
    t.equal(result, 'v');
    t.end();
});

test('bindu: chandra: varna: toYan: throws on non-ik', (t) => {
    const [error] = tryCatch(toYan, 'k');
    
    t.equal(error.message, 'Received non-ik: k');
    t.end();
});

test('bindu: chandra: varna: isSavarnaAc: a/A', (t) => {
    const result = isSavarnaAc('a', 'A');
    
    t.ok(result);
    t.end();
});

test('bindu: chandra: varna: isGhoshavat: g', (t) => {
    const result = isGhoshavat('g');
    
    t.ok(result);
    t.end();
});

test('bindu: chandra: varna: isGhoshavat: k', (t) => {
    const result = isGhoshavat('k');
    
    t.notOk(result);
    t.end();
});

test('bindu: chandra: varna: homorganicOf: k (stop, restricted set)', (t) => {
    const result = homorganicOf('k');
    
    t.equal(result, 'N');
    t.end();
});

test('bindu: chandra: varna: homorganicOf: y (semivowel, excluded)', (t) => {
    const result = homorganicOf('y');
    
    t.notOk(result);
    t.end();
});

test('bindu: chandra: varna: ruKhar: a + c', (t) => {
    const result = ruKhar('a', 'c');
    
    t.equal(result, 'aS');
    t.end();
});

test('bindu: chandra: varna: ruKhar: a + k (default branch)', (t) => {
    const result = ruKhar('a', 'k');
    
    t.equal(result, 'aH');
    t.end();
});

test('bindu: chandra: varna: add: returns the same array reference it mutated', (t) => {
    const rules = [];
    const result = add(rules, 'a', 'i', 'e');
    
    t.ok(result === rules);
    t.end();
});

test('bindu: chandra: varna: add: pushes a {first, second, result} entry', (t) => {
    const rules = [];
    
    add(rules, 'a', 'i', 'e');
    const result = rules;
    
    const expected = [{
        first: 'a',
        second: 'i',
        result: 'e',
    }];
    
    t.deepEqual(result, expected);
    t.end();
});
