import {AC, add} from '#varna';

export const report = () => 'word-final "t" sandhi (8.4.40, 8.4.60, 8.4.41, jaśtva/anunāsika families)';

const CONS_RESULT = {
    c: 'c',
    C: 'c',
    j: 'j',
    J: 'j',
    w: 'w',
    W: 'w',
    q: 'q',
    Q: 'q',
    l: 'l',
};

export const rules = () => {
    const out = [];
    const first = 't';
    
    for (const s of AC)
        add(out, first, s, `d ${s}`);
    
    add(out, first, 'S', 'c C');
    add(out, first, 'h', 'd D');
    
    for (const s of 'NYRnm')
        add(out, first, s, `n ${s}`);
    
    for (const s of 'gGcCjJwWqQdDbByrlv')
        add(out, first, s, `${CONS_RESULT[s] || 'd'} ${s}`);
    
    return out;
};
