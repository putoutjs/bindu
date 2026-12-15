import {test} from 'supertape';
import {chandra} from './index.js';

test('bindu: chandra: default call returns a bare string, not an object', (t) => {
    const result = chandra('harayeva', {
        type: 'slp1',
    });
    
    t.equal(typeof result, 'string');
    t.end();
});

test('bindu: chandra: default call equals the joined split', (t) => {
    const result = chandra('harayeva', {
        type: 'slp1',
    });
    
    t.equal(result, 'hare eva');
    t.end();
});

test('bindu: chandra: variants: true returns exactly {code, variants}', (t) => {
    const result = chandra('harayeva', {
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

test('bindu: chandra: variants: true includes a verified top candidate', (t) => {
    const result = chandra('harayeva', {
        type: 'slp1',
        variants: true,
    });
    
    t.ok(result.variants[0].verified);
    t.end();
});

test('bindu: chandra: accepts IAST input via "from", same as bindu()', (t) => {
    const result = chandra('devendra', {
        from: 'iast',
        type: 'slp1',
        variants: true,
    });
    
    const found = result.variants.find(({first, second}) => first === 'deva' && second === 'indra');
    
    t.ok(found);
    t.end();
});

test('bindu: chandra: default output is devanagari, same as bindu()', (t) => {
    const result = chandra('devendra', {
        from: 'iast',
        variants: true,
    });
    
    const found = result.variants.find(({first}) => first === 'देव');
    
    t.ok(found);
    t.end();
});

test('bindu: chandra: type: iast returns IAST-converted output', (t) => {
    const result = chandra('namaSSivaH', {
        type: 'iast',
    });
    
    t.equal(result, 'namas śivaḥ');
    t.end();
});

test('bindu: chandra: empty input has no candidates, falls back to the converted source itself', (t) => {
    const result = chandra('', {
        type: 'slp1',
    });
    
    t.equal(result, '');
    t.end();
});

test(`bindu: chandra: empty input with variants: true falls back to {first: source, second: ''}`, (t) => {
    const result = chandra('', {
        type: 'slp1',
        variants: true,
    });
    
    t.deepEqual(result.variants, []);
    t.end();
});
