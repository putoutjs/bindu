import {test} from 'supertape';
import {report, rules} from './index.js';

test('chandra: prakriya: visarga: apply-s-elision: rules', (t) => {
    const result = rules();
    const expected = [{
        first: 's',
        second: '',
        result: 'H',
    }];
    
    t.deepEqual(result, expected);
    t.end();
});

test('chandra: prakriya: visarga: apply-s-elision: report', (t) => {
    const result = report();
    const expected = 'bare trailing "s" realizes as visarga "H" at a word boundary with nothing following';
    
    t.equal(result, expected);
    t.end();
});
