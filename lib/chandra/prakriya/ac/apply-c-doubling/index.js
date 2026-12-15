import {add} from '#varna';

export const report = () => 'vowel + c/C doubling before a following c (chatva-adjacent minor rule)';

export const rules = () => {
    const out = [];
    
    for (const f of 'aiufx')
        add(out, f, 'C', `${f} cC`);
    
    return out;
};
