import {test} from 'supertape';
import {
    isGoodFirst,
    isGoodSecond,
    isValid,
    splitAll,
    splitAt,
} from './viccheda.js';

const hasSplit = (splits, first, second) => {
    for (const a of splits) {
        if (a.first === first && a.second === second)
            return true;
    }
    
    return false;
};

test('chandra: viccheda: isGoodFirst: ok', (t) => {
    const result = isGoodFirst('rAma');
    
    t.ok(result);
    t.end();
});

test('chandra: viccheda: isGoodFirst: bad final', (t) => {
    const result = isGoodFirst('PalaM');
    
    t.notOk(result);
    t.end();
});

test('chandra: viccheda: isGoodFirst: two consonants', (t) => {
    const result = isGoodFirst('rAmk');
    
    t.notOk(result);
    t.end();
});

test('chandra: viccheda: isGoodFirst: two vowels', (t) => {
    const result = isGoodFirst('rAmai');
    
    t.notOk(result);
    t.end();
});

test('chandra: viccheda: isGoodFirst: empty', (t) => {
    const result = isGoodFirst('');
    
    t.ok(result);
    t.end();
});

test('chandra: viccheda: isGoodSecond: ok', (t) => {
    const result = isGoodSecond('yogena');
    
    t.ok(result);
    t.end();
});

test('chandra: viccheda: isGoodSecond: yan + sparsha', (t) => {
    const result = isGoodSecond('lga');
    
    t.notOk(result);
    t.end();
});

test('chandra: viccheda: isGoodSecond: short', (t) => {
    const result = isGoodSecond('a');
    
    t.ok(result);
    t.end();
});

test('chandra: viccheda: isGoodSecond: two vowels', (t) => {
    const result = isGoodSecond('ai');
    
    t.notOk(result);
    t.end();
});

test('chandra: viccheda: isGoodSecond: afR', (t) => {
    const result = isGoodSecond('afRa');
    
    t.ok(result);
    t.end();
});

test('chandra: viccheda: isValid', (t) => {
    const result = isValid({
        first: 'rAma',
        second: 'iva',
    });
    
    t.ok(result);
    t.end();
});

test('chandra: viccheda: isValid: bad', (t) => {
    const result = isValid({
        first: 'PalaM',
        second: 'iva',
    });
    
    t.notOk(result);
    t.end();
});

test('chandra: viccheda: splitAt: prefix', (t) => {
    t.ok(hasSplit(splitAt('ceti', 1), 'ce', 'ti'));
    t.end();
});

test('chandra: viccheda: splitAt: standard', (t) => {
    t.ok(hasSplit(splitAt('ceti', 1), 'ca', 'iti'));
    t.end();
});

test('chandra: viccheda: splitAt: sa', (t) => {
    t.ok(hasSplit(splitAt('saH', 1), 'sas', 'H'));
    t.end();
});

test('chandra: viccheda: splitAt: visarga to s', (t) => {
    t.ok(hasSplit(splitAt('rAmaH', 4), 'rAmas', ''));
    t.end();
});

test('chandra: viccheda: splitAt: visarga to r', (t) => {
    t.ok(hasSplit(splitAt('punaH', 4), 'punar', ''));
    t.end();
});

test('chandra: viccheda: splitAll: guna', (t) => {
    t.ok(hasSplit(splitAll('harayeva'), 'hare', 'eva'));
    t.end();
});

test('chandra: viccheda: splitAll: anusvara', (t) => {
    t.ok(hasSplit(splitAll('rAmaNkaroti'), 'rAmam', 'karoti'));
    t.end();
});

test('chandra: viccheda: splitAll: visarga', (t) => {
    t.ok(hasSplit(splitAll('namaSSivaH'), 'namas', 'SivaH'));
    t.end();
});
