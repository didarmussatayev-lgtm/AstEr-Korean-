import { buildPlan, partAtOf } from './h1-build';
import { spec as s01 } from './h1-01';
import { spec as s02 } from './h1-02';
import { spec as s03 } from './h1-03';
import { spec as s04 } from './h1-04';
import { spec as s05 } from './h1-05';
import { spec as s06 } from './h1-06';
import { spec as s07 } from './h1-07';
import { spec as s08 } from './h1-08';
import { spec as s09 } from './h1-09';
import { spec as s10 } from './h1-10';
import { spec as s11 } from './h1-11';
import { spec as s12 } from './h1-12';
import { spec as s13 } from './h1-13';
import { spec as s14 } from './h1-14';
import { spec as s15 } from './h1-15';

/** all HSK 1 lessons, in the order of the textbook */
export const h1Specs = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15];

export const h1Plans = Object.fromEntries(h1Specs.map((s) => [`h1-${String(s.n).padStart(2, '0')}`, buildPlan(s)]));
export const h1PartAt = Object.fromEntries(h1Specs.map((s) => [`h1-${String(s.n).padStart(2, '0')}`, partAtOf(s)]));
