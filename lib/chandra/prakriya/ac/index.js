import * as applyASandhi from './apply-a-sandhi/index.js';
import * as applyIkSandhi from './apply-ik-sandhi/index.js';
import * as applyEcSandhi from './apply-ec-sandhi/index.js';
import * as applyCDoubling from './apply-c-doubling/index.js';

export const mappers = {
    'apply-a-sandhi': applyASandhi,
    'apply-ik-sandhi': applyIkSandhi,
    'apply-ec-sandhi': applyEcSandhi,
    'apply-c-doubling': applyCDoubling,
};

export const rules = () => Object
    .values(mappers)
    .flatMap((mapper) => mapper.rules());
