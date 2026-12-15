import {
    HAL,
    add,
    isGhoshavat,
    isAnunasika,
} from '#varna';

export const report = () => 'jaśtva (8.2.39): word-final k/w/p voice/nasalize before a voiced sound';

const VARGA = {
    k: {
        anunasika: 'N',
        ghosha: 'g',
        h: 'G',
    },
    w: {
        anunasika: 'R',
        ghosha: 'q',
        h: 'Q',
    },
    p: {
        anunasika: 'm',
        ghosha: 'b',
        h: 'B',
    },
};

export const rules = () => {
    const out = [];
    
    for (const f of 'kwp')
        for (const s of HAL) {
            if (!isGhoshavat(s))
                continue;
            
            const v = VARGA[f];
            const fResult = isAnunasika(s) ? v.anunasika : v.ghosha;
            const sResult = s === 'h' ? v.h : s;
            
            add(out, f, s, `${fResult} ${sResult}`);
        }
    
    return out;
};
