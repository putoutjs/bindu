import {AC, add} from '#varna';

export const report = () => 'word-final "n" sandhi, including the "an"/"in" nasal-doubling cases';

const RESULT = {
    j: 'Y',
    J: 'Y',
    S: 'Y',
    q: 'R',
    Q: 'R',
    l: '~l',
    c: 'MS',
    C: 'MS',
    w: 'Mz',
    W: 'Mz',
    t: 'Ms',
    T: 'Ms',
};

export const rules = () => {
    const out = [];
    const first = 'n';
    
    for (const f of 'ai')
        for (const s of AC)
            add(out, `${f}n`, s, `${f}nn ${s}`);
    
    for (const s of 'kKgGNcCjJYwWqQRtTdDnpPbBmyrlvSzsh') {
        const fResult = RESULT[s];
        
        if (fResult)
            add(out, first, s, `${fResult} ${s}`);
    }
    
    add(out, first, 'l', 'Ml l');
    
    for (const s of 'NYRnm')
        add(out, first, s, `n ${s}`);
    
    return out;
};
