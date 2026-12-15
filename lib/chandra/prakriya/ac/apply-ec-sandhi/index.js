import {AC, add} from '#varna';

export const report = () => `eco'yavāyāvaḥ (6.1.78) + eṅaḥ padāntād ati exception (6.1.109): e/E/O + vowel`;

export const rules = () => {
    const out = [];
    
    for (const s of AC)
        add(out, 'e', s, s === 'a' ? `e '` : `ay ${s}`);
    
    for (const s of AC)
        add(out, 'E', s, `Ay ${s}`);
    
    for (const s of AC)
        add(out, 'O', s, `Av ${s}`);
    
    return out;
};
