import {
    AC,
    HAL,
    add,
    isGhoshavat,
    ruKhar,
} from '#varna';

export const report = () => 'visarga sandhi after a long "As"';

export const rules = () => {
    const out = [];
    const first = 'As';
    
    for (const s of AC)
        add(out, first, s, `A ${s}`);
    
    for (const s of HAL)
        add(out, first, s, `${isGhoshavat(s) ? 'A' : ruKhar('A', s)} ${s}`);
    
    return out;
};
