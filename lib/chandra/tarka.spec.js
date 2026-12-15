import {test} from 'supertape';
import {tarka} from './tarka.js';

test('chandra: tarka: score: both halves are words', (t) => {
    const [{first}] = tarka([{
        first: 'xyz',
        second: 'ca',
    }, {
        first: 'rAma',
        second: 'ca',
    }], 'rAmaca');
    
    t.equal(first, 'rAma');
    t.end();
});

test('chandra: tarka: verified sorts above higher score', (t) => {
    const [{first}] = tarka([{
        first: 'rAma',
        second: 'ca',
    }, {
        first: 'rAmI',
        second: 'iva',
    }], 'rAmIva');
    
    t.equal(first, 'rAmI');
    t.end();
});

test('chandra: tarka: verified', (t) => {
    const [{verified}] = tarka([{
        first: 'rAmI',
        second: 'iva',
    }], 'rAmIva');
    
    t.ok(verified);
    t.end();
});

test('chandra: tarka: score: empty second is credited', (t) => {
    const [{score}] = tarka([{
        first: 'rAma',
        second: '',
    }], 'rAma');
    
    t.equal(score, 2);
    t.end();
});

test('chandra: tarka: longer first wins a tie', (t) => {
    const [{first}] = tarka([{
        first: 'xy',
        second: 'ca',
    }, {
        first: 'xyzw',
        second: 'ca',
    }], 'xyzwca');
    
    t.equal(first, 'xyzw');
    t.end();
});
