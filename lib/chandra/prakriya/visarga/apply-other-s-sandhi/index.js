import {
    AC,
    HAL,
    add,
    isGhoshavat,
    ruKhar,
    toDirgha,
} from '#varna';

export const report = () => 'visarga sandhi after any other vowel + r/s (non-"as"/"As" finals)';

const lengthen = (vowel) => 'eEoO'.includes(vowel) ? vowel : toDirgha(vowel);

export const rules = () => {
    const out = [];
    
    for (const fVowel of 'aAiIuUfFeEoO')
        for (const fCons of 'rs') {
            const first = fVowel + fCons;
            
            if (first === 'as' || first === 'As')
                continue;
            
            for (const s of AC)
                add(out, first, s, `${fVowel}r ${s}`);
            
            for (const s of HAL) {
                const fResult = isGhoshavat(s)
                    ? s === 'r' ? lengthen(fVowel) : `${fVowel}r`
                    : ruKhar(fVowel, s);
                
                add(out, first, s, `${fResult} ${s}`);
            }
        }
    
    return out;
};
