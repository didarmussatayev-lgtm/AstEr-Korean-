import { buildPlan, partAtOf } from './h1-build';
import { spec as s01 } from './h3-01';
import { spec as s02 } from './h3-02';
import { spec as s03 } from './h3-03';
import { spec as s04 } from './h3-04';
import { spec as s05 } from './h3-05';
import { spec as s06 } from './h3-06';
import { spec as s07 } from './h3-07';
import { spec as s08 } from './h3-08';
import { spec as s09 } from './h3-09';
import { spec as s10 } from './h3-10';

/** all HSK 3 lessons, in the order of the textbook */
export const h3Specs = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10];

export const h3Plans = Object.fromEntries(h3Specs.map((s) => [`h3-${String(s.n).padStart(2, '0')}`, buildPlan(s)]));
export const h3PartAt = Object.fromEntries(h3Specs.map((s) => [`h3-${String(s.n).padStart(2, '0')}`, partAtOf(s)]));
