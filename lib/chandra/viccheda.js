import {generateRules} from './prakriya/index.js';

const isUndefined = (a) => typeof a === 'undefined';

const buildMap = () => {
    const map = new Map();
    
    for (const {first, second, result} of generateRules()) {
        if (!map.has(result))
            map.set(result, []);
        
        map.get(result).push([first, second]);
        
        const noSpaces = result.replace(/ /g, '');
        
        if (noSpaces !== result) {
            if (!map.has(noSpaces))
                map.set(noSpaces, []);
            
            map.get(noSpaces).push([first, second]);
        }
    }
    
    return map;
};

const MAP = buildMap();
const LEN_LONGEST_KEY = Math.max(...[...MAP.keys()].map((k) => k.length));

const AC = new Set('aAiIuUfFxXeEoO');
const HAL = new Set('kKgGNcCjJYwWqQRtTdDnpPbBmyrlvzSsh');
const VALID_FINALS = new Set('aAiIuUfFxXeEoOHkNwRtpnmsr');
const YAN = new Set('yrlv');
const SPARSHA = new Set('kKgGNcCjJYwWqQRtTdDnpPbBm');

export const isGoodFirst = (text) => {
    const chars = [...text];
    const y = chars.at(-1);
    const x = chars.at(-2);
    
    if (!isUndefined(x) && !isUndefined(y) && (AC.has(x) && AC.has(y)) || HAL.has(x) && HAL.has(y))
        return false;
    
    if (!chars.length)
        return true;
    
    return VALID_FINALS.has(chars.at(-1));
};

export const isGoodSecond = (text) => {
    const chars = [...text];
    const [x] = chars;
    const [, y] = chars;
    
    if (isUndefined(x) || isUndefined(y))
        return true;
    
    if (AC.has(x) && AC.has(y))
        return text.startsWith('afR');
    
    return !(YAN.has(x) && SPARSHA.has(y));
};

export const isValid = (split) => isGoodFirst(split.first) && isGoodSecond(split.second);

const visargaToS = (s) => `${s.slice(0, -1)}s`;
const visargaToR = (s) => `${s.slice(0, -1)}r`;

export const splitAt = (input, i) => {
    const res = [];
    
    res.push({
        first: input.slice(0, i + 1),
        second: input
            .slice(i + 1)
            .replace(/^\s+/, ''),
        kind: 'prefix',
    });
    
    const first0 = input.slice(0, i + 1);
    
    if (first0 === 'sa' || first0 === 'eza')
        res.push({
            first: `${first0}s`,
            second: input
                .slice(i + 1)
                .replace(/^\s+/, ''),
            kind: 'standard',
        });
    
    if (input.length === i + 1 && input.endsWith('H')) {
        res.push({
            first: visargaToS(input),
            second: '',
            kind: 'standard',
        });
        res.push({
            first: visargaToR(input),
            second: '',
            kind: 'standard',
        });
    }
    
    for (let j = i; j < Math.min(input.length, i + LEN_LONGEST_KEY + 1); j++) {
        const combination = input.slice(i, j);
        const pairs = MAP.get(combination);
        
        if (!pairs)
            continue;
        
        for (const [f, s] of pairs) {
            const first = input.slice(0, i) + f;
            const second = (s + input.slice(j)).replace(/^\s+/, '');
            
            res.push({
                first,
                second,
                kind: 'standard',
            });
        }
    }
    
    return res;
};

export const splitAll = (input) => {
    const splits = [];
    
    for (let i = 0; i < input.length; i++)
        splits.push(...splitAt(input, i));
    
    return splits;
};
