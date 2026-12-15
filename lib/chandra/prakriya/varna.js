import {
    GUNA,
    VRIDDHI,
    YAN_MAP,
    DIRGHA_MAP,
    VARGA_NASAL,
    astiVoicedHal,
} from '#pratyahara';

export {HAL} from '#pratyahara';
export const isGhoshavat = astiVoicedHal;

export const AC = 'aAiIuUfFxXeEoO';

export const isSavarnaAc = (f, s) => f.toLowerCase() === s.toLowerCase();

const DIRGHA = {
    ...DIRGHA_MAP,
    x: 'X',
    e: 'e',
    E: 'E',
    o: 'o',
    O: 'O',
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

const isAnunasikaChar = new Set('NYRnm');

export const isAnunasika = (c) => isAnunasikaChar.has(c);

export const add = (rules, first, second, result) => {
    rules.push({
        first,
        second,
        result,
    });
    
    return rules;
};
