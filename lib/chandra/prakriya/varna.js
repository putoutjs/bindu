import {
    GUNA,
    VARGA_NASAL,
    VRIDDHI,
    YAN_MAP,
    DIRGHA_MAP,
    astiVoicedHal,
} from '#pratyahara';

export {HAL} from '#pratyahara';
export const isGhoshavat = astiVoicedHal;

export const AC = 'aAiIuUfFxXeEoO';

export const isSavarnaAc = (f, s) => f.toLowerCase() === s.toLowerCase();

const DIRGHA = {
    ...DIRGHA_MAP,
    x: 'X',
};

const throwNonVowel = (f) => {
    throw Error(`Received non-vowel: ${f}`);
};

export const toDirgha = (f) => DIRGHA[f] || throwNonVowel(f);

const throwNonIk = (f) => {
    throw Error(`Received non-ik: ${f}`);
};

export const toYan = (f) => YAN_MAP[f] || throwNonIk(f);

export const GUNA_VRIDDHI = {
    ...GUNA,
    ...VRIDDHI,
    a: 'A',
    A: 'A',
    X: 'al',
};

const RU_KHAR = {
    c: 'S',
    C: 'S',
    w: 'z',
    W: 'z',
    t: 's',
    T: 's',
    S: 'S',
    s: 's',
};

export const ruKhar = (vowel, s) => vowel + (RU_KHAR[s] || 'H');

const STOP_CONSONANTS = new Set('kKgGcCjJwWqQtTdDpPbB');

export const homorganicOf = (s) => STOP_CONSONANTS.has(s) ? VARGA_NASAL[s] : null;

const ANUNASIKA = new Set('NYRnm');

export const isAnunasika = (s) => ANUNASIKA.has(s);

export const add = (rules, first, second, result) => {
    rules.push({
        first,
        second,
        result,
    });
    
    return rules;
};
