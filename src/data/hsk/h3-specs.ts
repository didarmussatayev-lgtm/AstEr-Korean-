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
import { spec as s11 } from './h3-11';
import { spec as s12 } from './h3-12';
import { spec as s13 } from './h3-13';
import { spec as s14 } from './h3-14';
import { spec as s15 } from './h3-15';
import { spec as s16 } from './h3-16';
import { spec as s17 } from './h3-17';
import { spec as s18 } from './h3-18';
import { spec as s19 } from './h3-19';
import { spec as s20 } from './h3-20';

/** all HSK 3 lessons, in the order of the textbook */
export const h3Specs = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20];

export const h3Plans = Object.fromEntries(h3Specs.map((s) => [`h3-${String(s.n).padStart(2, '0')}`, buildPlan(s)]));
export const h3PartAt = Object.fromEntries(h3Specs.map((s) => [`h3-${String(s.n).padStart(2, '0')}`, partAtOf(s)]));
