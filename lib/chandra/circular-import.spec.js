import {test} from 'supertape';
import {bindu} from '../bindu.js';

test('bindu: chandra: re-exported from bindu.js: entering the module graph through bindu.js does not throw a TDZ error on toIAST', (t) => {
    const result = bindu('harayeva', {
        type: 'slp1',
    });
    
    t.ok(result.code);
    t.end();
});
