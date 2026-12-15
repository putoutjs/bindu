import {
    HAL,
    add,
    homorganicOf,
} from '#varna';

export const report = () => 'anusvāra + homorganic-nasal parasavarṇa (8.4.58)';

export const rules = () => {
    const out = [];
    
    for (const s of HAL) {
        const homorganic = homorganicOf(s);
        
        if (homorganic)
            add(out, 'm', s, `${homorganic} ${s}`);
        
        add(out, 'm', s, `M ${s}`);
    }
    
    return out;
};
