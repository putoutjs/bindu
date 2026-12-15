import {
    AC,
    HAL,
    add,
    isGhoshavat,
    ruKhar,
} from '#varna';

export const report = () => 'visarga sandhi after a short "as" (8.3.17/8.2.66 family)';

export const rules = () => {
    const out = [];
    const first = 'as';
    
    for (const s of AC)
        add(out, first, s, s === 'a' ? `o '` : `a ${s}`);
    
    for (const s of HAL)
        add(out, first, s, `${isGhoshavat(s) ? 'o' : ruKhar('a', s)} ${s}`);
    
    return out;
};
