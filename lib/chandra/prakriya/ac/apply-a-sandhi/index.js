import {
    AC,
    add,
    GUNA_VRIDDHI,
} from '#varna';

export const report = () => 'ād guṇaḥ / vṛddhir eci (6.1.87–6.1.91): a/A + vowel';

export const rules = () => {
    const out = [];
    
    for (const f of 'aA')
        for (const s of AC)
            add(out, f, s, GUNA_VRIDDHI[s]);
    
    return out;
};
