import { buildPlan, partAtOf } from './h1-build';
import { spec as s01 } from './h1-01';
import { spec as s02 } from './h1-02';
import { spec as s03 } from './h1-03';
import { spec as s04 } from './h1-04';

/** all HSK 1 lessons, in the order of the textbook */
export const h1Specs = [s01, s02, s03, s04];

export const h1Plans = Object.fromEntries(h1Specs.map((s) => [`h1-${String(s.n).padStart(2, '0')}`, buildPlan(s)]));
export const h1PartAt = Object.fromEntries(h1Specs.map((s) => [`h1-${String(s.n).padStart(2, '0')}`, partAtOf(s)]));
