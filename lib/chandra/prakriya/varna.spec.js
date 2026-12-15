import {test} from 'supertape';
import {tryCatch} from 'try-catch';
import {
    GUNA_VRIDDHI,
    add,
    homorganicOf,
    isAnunasika,
    isGhoshavat,
    isSavarnaAc,
    ruKhar,
    toDirgha,
    toYan,
} from '#varna';

test('chandra: varna: GUNA_VRIDDHI: i', (t) => {
    t.equal(GUNA_VRIDDHI.i, 'e');
    t.end();
});

test('chandra: varna: GUNA_VRIDDHI: e', (t) => {
    t.equal(GUNA_VRIDDHI.e, 'E');
    t.end();
});

test('chandra: varna: GUNA_VRIDDHI: a', (t) => {
    t.equal(GUNA_VRIDDHI.a, 'A');
    t.end();
});

test('chandra: varna: GUNA_VRIDDHI: X', (t) => {
    t.equal(GUNA_VRIDDHI.X, 'al');
    t.end();
});

test('chandra: varna: toDirgha: i', (t) => {
    const result = toDirgha('i');
    const expected = 'I';
    
    t.equal(result, expected);
    t.end();
});

test('chandra: varna: toDirgha: x', (t) => {
    const result = toDirgha('x');
    const expected = 'X';
    
    t.equal(result, expected);
    t.end();
});

test('chandra: varna: toDirgha: non-vowel', (t) => {
    const [error] = tryCatch(toDirgha, 'k');
    
    t.equal(error.message, 'Received non-vowel: k');
    t.end();
});

test('chandra: varna: toYan: u', (t) => {
    const result = toYan('u');
    const expected = 'v';
    
    t.equal(result, expected);
    t.end();
});

test('chandra: varna: toYan: non-ik', (t) => {
    const [error] = tryCatch(toYan, 'e');
    
    t.equal(error.message, 'Received non-ik: e');
    t.end();
});

test('chandra: varna: isGhoshavat: g', (t) => {
    const result = isGhoshavat('g');
    
    t.ok(result);
    t.end();
});

test('chandra: varna: isGhoshavat: k', (t) => {
    const result = isGhoshavat('k');
    
    t.notOk(result);
    t.end();
});

test('chandra: varna: isAnunasika: n', (t) => {
    const result = isAnunasika('n');
    
    t.ok(result);
    t.end();
});

test('chandra: varna: isAnunasika: g', (t) => {
    const result = isAnunasika('g');
    
    t.notOk(result);
    t.end();
});

test('chandra: varna: homorganicOf: k', (t) => {
    const result = homorganicOf('k');
    const expected = 'N';
    
    t.equal(result, expected);
    t.end();
});

test('chandra: varna: homorganicOf: y', (t) => {
    const result = homorganicOf('y');
    
    t.notOk(result);
    t.end();
});

test('chandra: varna: isSavarnaAc', (t) => {
    t.ok(isSavarnaAc('a', 'A'));
    t.end();
});

test('chandra: varna: ruKhar: c', (t) => {
    const result = ruKhar('a', 'c');
    const expected = 'aS';
    
    t.equal(result, expected);
    t.end();
});

test('chandra: varna: ruKhar: k', (t) => {
    const result = ruKhar('a', 'k');
    const expected = 'aH';
    
    t.equal(result, expected);
    t.end();
});

test('chandra: varna: add', (t) => {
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

test('chandra: varna: add: returns rules', (t) => {
    const rules = [];
    const result = add(rules, 'a', 'i', 'e');
    
    t.equal(result, rules);
    t.end();
});
