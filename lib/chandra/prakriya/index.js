import {rules as acRules} from './ac/index.js';
import {rules as visargaRules} from './visarga/index.js';
import {rules as halRules} from './hal/index.js';

const MAPPERS = [acRules, visargaRules, halRules];

export const generateRules = () => MAPPERS.flatMap((mapper) => mapper());
