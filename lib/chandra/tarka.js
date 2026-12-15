import {praptaPratapadika} from '../pratipadika.js';
import {avyayamAsti} from '../avyaya/index.js';
import {bindu} from '../bindu.js';

const isKnownWord = (word) => praptaPratapadika(word) || avyayamAsti(word);

const scoreOf = (split) => {
    const firstScore = Number(isKnownWord(split.first));
    const secondScore = Number(split.second !== '' && isKnownWord(split.second));
    
    return firstScore + secondScore;
};

const minLengthOf = (split) => split.second === '' ? 0 : Math.min(split.first.length, split.second.length);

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
        
        return minLengthOf(b) - minLengthOf(a);
    });
