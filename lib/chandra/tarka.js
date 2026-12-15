import {praptaPratapadika} from '../pratipadika.js';
import {avyayamAsti} from '../avyaya/index.js';
import {bindu} from '../bindu.js';

const MIN_STEM_LENGTH = 3;

const isStem = (word) => word.length >= MIN_STEM_LENGTH && Boolean(praptaPratapadika(word));
const isKnownWord = (word) => isStem(word) || avyayamAsti(word);

const scoreOf = (split) => {
    const firstScore = Number(isKnownWord(split.first));
    const secondScore = split.second === '' ? 1 : Number(isKnownWord(split.second));
    
    return firstScore + secondScore;
};

const verifies = (split, original) => {
    const joined = `${split.first} ${split.second}`.trim();
    const forward = bindu(joined, {
        type: 'slp1',
    }).code;
    
    return forward === original;
};

export const tarka = (candidates, original) => candidates
    .map((split) => ({
        ...split,
        score: scoreOf(split),
        verified: verifies(split, original),
    }))
    .sort((a, b) => {
        const verifiedDiff = Number(b.verified) - Number(a.verified);
        
        if (verifiedDiff)
            return verifiedDiff;
        
        const scoreDiff = b.score - a.score;
        
        if (scoreDiff)
            return scoreDiff;
        
        return b.first.length - a.first.length;
    });
