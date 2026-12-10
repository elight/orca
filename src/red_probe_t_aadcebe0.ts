// t_aadcebe0 deliberate-red proof: their oxlint config denies warnings on import/* rules.
// Self-import trips import/no-self-import; importing a name this file never exports trips import/named.
import { notExported } from "./red_probe_t_aadcebe0.js";
export const redProbe = notExported;
