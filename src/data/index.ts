import { PROJECTS } from './projects';
import { WORK } from './work';
import { TALKS } from './talks';
import { WRITING } from './writing';
import { newestFirst } from './ship-date';
import type { Entry } from './journal';

export const JOURNAL = newestFirst<Entry>([...PROJECTS, ...WORK, ...TALKS, ...WRITING]);
