import * as applyAsSandhi from './apply-as-sandhi/index.js';
import * as applyAasSandhi from './apply-aas-sandhi/index.js';
import * as applyOtherSSandhi from './apply-other-s-sandhi/index.js';
import * as applySElision from './apply-s-elision/index.js';

export const mappers = {
    'apply-as-sandhi': applyAsSandhi,
    'apply-aas-sandhi': applyAasSandhi,
    'apply-other-s-sandhi': applyOtherSSandhi,
    'apply-s-elision': applySElision,
};

export const rules = () => Object
    .values(mappers)
    .flatMap((mapper) => mapper.rules());
