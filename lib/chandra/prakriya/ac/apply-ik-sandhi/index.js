import {
    AC,
    add,
    isSavarnaAc,
    toDirgha,
    toYan,
} from '#varna';

export const report = () => 'iko yaṇ aci (6.1.77), savarṇa-dīrgha (6.1.101): i/I/u/U/f/F + vowel';

export const rules = () => {
    const out = [];
    
    for (const f of 'iIuUfF')
        for (const s of AC)
            add(
                out,
                f,
                s,
                isSavarnaAc(f,
                    s) ? toDirgha(s) : `${toYan(f)} ${s}`,
            );
    
    return out;
};
