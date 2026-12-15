import * as applyTSandhi from './apply-t-sandhi/index.js';
import * as applyNSandhi from './apply-n-sandhi/index.js';
import * as applyMSandhi from './apply-m-sandhi/index.js';
import * as applyOtherConsSandhi from './apply-other-cons-sandhi/index.js';

export const mappers = {
    'apply-t-sandhi': applyTSandhi,
    'apply-n-sandhi': applyNSandhi,
    'apply-m-sandhi': applyMSandhi,
    'apply-other-cons-sandhi': applyOtherConsSandhi,
};

export const rules = () => Object
    .values(mappers)
    .flatMap((mapper) => mapper.rules());
