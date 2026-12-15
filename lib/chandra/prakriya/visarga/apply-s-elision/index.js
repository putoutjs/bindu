import {add} from '#varna';

export const report = () => 'bare trailing "s" realizes as visarga "H" at a word boundary with nothing following';

export const rules = () => {
    const out = [];
    
    add(out, 's', '', 'H');
    
    return out;
};
