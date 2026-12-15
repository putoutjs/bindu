import * as applyAasSandhi from './apply-aas-sandhi/index.js';
import * as applyOtherSSandhi from './apply-other-s-sandhi/index.js';
import * as applySElision from './apply-s-elision/index.js';

export const mappers = {
    'apply-as-sandhi': applyAasSandhi,
    'apply-other-s-sandhi': applyOtherSSandhi,
    'apply-s-elision': applySElision,
};

export const rules = () => Object
    .values(mappers)
    .flatMap((mapper) => mapper.rules());
