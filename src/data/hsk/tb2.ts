import type { TbLesson } from './tb';
import { tb2a } from './tb2-a';
import { tb2b } from './tb2-b';
import { tb2c } from './tb2-c';
import { tb2d } from './tb2-d';
import { tb2e } from './tb2-e';
import { tb2f } from './tb2-f';

/** HSK 2 student book material for every lesson */
export const tb2: Record<number, TbLesson> = { ...tb2a, ...tb2b, ...tb2c, ...tb2d, ...tb2e, ...tb2f };
