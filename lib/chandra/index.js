import {
    toSLP1,
    toDevanagari,
    toIAST,
} from '../bindu.js';
import {splitAll, isValid} from './viccheda.js';
import {tarka} from './tarka.js';

const slp1 = (a) => a;

const converterOf = (type) => {
    if (type === 'slp1')
        return slp1;
    
    if (type === 'iast')
        return toIAST;
    
    return null;
};

const dedupe = (splits) => {
    const seen = new Set();
    const out = [];
    
    for (const split of splits) {
        const key = `${split.first}|${split.second}`;
        
        if (seen.has(key))
            continue;
        
        seen.add(key);
        out.push(split);
    }
    
    return out;
};

export const chandra = (text, overrides = {}) => {
    const {
        type,
        from,
        variants: withVariants,
    } = overrides;
    
    const source = toSLP1(text, from);
    
    const candidates = dedupe(
        splitAll(source).filter(isValid),
    );
    
    const ranked = tarka(candidates, source);
    const convert = converterOf(type) || toDevanagari;
    
    const toVariant = ({first, second, score, verified}) => ({
        first: convert(first),
        second: convert(second),
        score,
        verified,
    });
    
    const variants = ranked.map(toVariant);
    
    const best = variants[0] || {
        first: convert(source),
        second: '',
    };
    
    const code = `${best.first} ${best.second}`.trim();
    
    if (!withVariants)
        return code;
    
    return {
        code,
        variants,
    };
};
