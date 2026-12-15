import {test} from 'supertape';
import {tarka} from './tarka.js';

test('bindu: chandra: tarka: prefers a real two-word split over an unknown whole-word pass-through', (t) => {
    const candidates = [{
        first: 'devendra',
        second: '',
    }, {
        first: 'deva',
        second: 'indra',
    }];
    
    const [best] = tarka(candidates, 'deva indra');
    const result = [best.first, best.second];
    
    const expected = [
        'deva',
        'indra',
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('bindu: chandra: tarka: does not give automatic credit to an unsplit candidate', (t) => {
    const [whole] = tarka([{
        first: 'devendra',
        second: '',
    }], 'devendra');
    
    t.equal(whole.score, 0);
    t.end();
});

test('bindu: chandra: tarka: on a tied score, prefers the split with the larger minimum segment length', (t) => {
    const candidates = [{
        first: 'de',
        second: 'varzi',
    }, {
        first: 'deva',
        second: 'fzi',
    }];
    
    const [best] = tarka(candidates, 'deva fzi');
    const result = [best.first, best.second];
    
    const expected = [
        'deva',
        'fzi',
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('bindu: chandra: tarka: verified candidates always outrank unverified ones regardless of score', (t) => {
    const candidates = [{
        first: 'rAmI',
        second: 'iva',
    }, {
        first: 'ra',
        second: 'amIva',
    }];
    
    const [best] = tarka(candidates, 'rAmIva');
    
    t.ok(best.verified);
    t.end();
});
