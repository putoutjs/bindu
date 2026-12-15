import {test} from 'supertape';
import {chandra} from './index.js';
import {chandra as exported} from '../bindu.js';

test('chandra: index: exported from bindu', (t) => {
    t.equal(exported, chandra);
    t.end();
});

test('chandra: index: string by default', (t) => {
    const result = chandra('rAmeva', {
        type: 'slp1',
    });
    
    t.equal(result, 'rAma iva');
    t.end();
});

test('chandra: index: typeof', (t) => {
    const result = chandra('rAmeva', {
        type: 'slp1',
    });
    
    t.equal(typeof result, 'string');
    t.end();
});

test('chandra: index: variants: keys', (t) => {
    const result = chandra('rAmeva', {
        type: 'slp1',
        variants: true,
    });
    
    const expected = [
        'code',
        'variants',
    ];
    
    t.deepEqual(Object.keys(result), expected);
    t.end();
});

test('chandra: index: variants: verified', (t) => {
    const {variants} = chandra('rAmeva', {
        type: 'slp1',
        variants: true,
    });
    
    t.ok(variants[0].verified);
    t.end();
});

test('chandra: index: variants: code', (t) => {
    const {code} = chandra('rAmeva', {
        type: 'slp1',
        variants: true,
    });
    
    t.equal(code, 'rAma iva');
    t.end();
});

test('chandra: index: one candidate: default', (t) => {
    const result = chandra('ka', {
        type: 'slp1',
    });
    
    t.equal(result, 'k a');
    t.end();
});

test('chandra: index: one candidate: variants', (t) => {
    const {variants} = chandra('ka', {
        type: 'slp1',
        variants: true,
    });
    
    t.equal(variants.length, 1);
    t.end();
});

test('chandra: index: no candidates: default', (t) => {
    const result = chandra('', {
        type: 'slp1',
        from: 'slp1',
    });
    
    t.equal(result, '');
    t.end();
});

test('chandra: index: no candidates: variants', (t) => {
    const result = chandra('', {
        type: 'slp1',
        from: 'slp1',
        variants: true,
    });
    
    const expected = {
        code: '',
        variants: [],
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('chandra: index: type: iast', (t) => {
    const result = chandra('rAmeva', {
        type: 'iast',
    });
    
    t.equal(result, 'rāma iva');
    t.end();
});

test('chandra: index: type: devanagari by default', (t) => {
    const result = chandra('rāmeva');
    
    t.equal(result, 'राम इव');
    t.end();
});

test('chandra: index: from: iast', (t) => {
    const result = chandra('rāmeva', {
        from: 'iast',
        type: 'slp1',
    });
    
    t.equal(result, 'rAma iva');
    t.end();
});

test('chandra: index: duplicates are removed', (t) => {
    const {variants} = chandra('harayeva', {
        type: 'slp1',
        variants: true,
    });
    
    const keys = [];
    
    for (const {first, second} of variants) {
        keys.push(`${first}|${second}`);
    }
    
    t.equal(new Set(keys).size, keys.length);
    t.end();
});
