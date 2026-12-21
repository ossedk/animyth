import { homeFighters } from './way-home-moves.mjs';

// Reach and leap are measured at the arena's close-up camera distance.
export const coreFighters = ['ombi', 'tuffel', 'skifer', 'mossum'];

import { wave2 } from './roster-wave2.mjs';

export const fighters = {
  // Wave 2 comes first so a hand-tuned entry below always wins.
  ...wave2,
  ...homeFighters,
  // The first four were rebuilt from their card art and now move on the shared roster rig.
  ombi: { hue:0xff7436, reach:.39, leap:.39, profile:'dash', scale:1.02, pace:1.3, limb:.5 },
  tuffel: { hue:0x9bd6ff, reach:.30, leap:0, profile:'slam', scale:1.1, pace:.75 },
  skifer: { hue:0x95c6f8, reach:.32, leap:.054 },
  mossum: { hue:0x9bd15a, reach:.33, leap:.12, profile:'sweep', scale:1.0, pace:1.0 },
  askefroe: { hue:0xff8731, reach:.36, leap:.15, profile:'jab', scale:.94, pace:1.28 },
  revling: { hue:0x67ecf8, reach:.43, leap:.23, profile:'dash', scale:1.03, pace:1.45 },
  rillik: { hue:0x52e7c7, reach:.37, leap:.25, profile:'dash', scale:1.03, pace:1.31 },
  brontik: { hue:0xb180ff, reach:.33, leap:.17, profile:'ram', scale:1.05, pace:.92 },
  glintfin: { hue:0x9fe5ff, reach:.40, leap:.28, profile:'jab', scale:1, pace:1.42 },
  cindervale: { hue:0xefad62, reach:.34, leap:.29, profile:'sweep', scale:1.02, pace:1.19, hover:.11 },
  plumm: { hue:0xb484fa, reach:.36, leap:.28, profile:'sweep', scale:.99, pace:1.08, hover:.17 },
  bulo: { hue:0x38def1, reach:.29, leap:.19, profile:'roll', scale:1.09, pace:.72, hover:.20 },
  olumo: { hue:0xf4c977, reach:.30, leap:.37, profile:'dive', scale:1.06, pace:1.43, hover:.14 },
  agerly: { hue:0xaede6b, reach:.36, leap:.085, profile:'sweep', scale:1.03, pace:.88 },
  vexara: { hue:0x8687fd, reach:.28, leap:.17, profile:'sweep', scale:1.03, pace:.73, hover:.12 },
  kazrith: { hue:0xff673a, reach:.29, leap:.20, profile:'slam', scale:1.12, pace:.77 },
  // Wave 1, rigged from measured landmarks (tools/rig_tripo_legends.py, AUTO).
  cindrel: { hue:0xff8a3c, reach:.40, leap:.27, profile:'dash', scale:.92, pace:1.48 },
  brazik: { hue:0xff7a2e, reach:.34, leap:.14, profile:'jab', scale:.98, pace:1.12 },
  pipple: { hue:0x5fe3f2, reach:.35, leap:.20, profile:'jab', scale:.98, pace:1.36 },
  nubbin: { hue:0xa9d867, reach:.33, leap:.16, profile:'jab', scale:.90, pace:1.30 },
  verdantler: { hue:0x9fd45c, reach:.36, leap:.20, profile:'ram', scale:1.10, pace:.86 },
  murkit: { hue:0xa07bff, reach:.40, leap:.30, profile:'dash', scale:.92, pace:1.40 },
  nyxie: { hue:0xb48cff, reach:.33, leap:.30, profile:'dive', scale:.96, pace:1.22, hover:.16 },
  lunessa: { hue:0x8f7dff, reach:.30, leap:.12, profile:'sweep', scale:1.08, pace:.78, hover:.06 },
  pebblo: { hue:0x8fc4f2, reach:.31, leap:.08, profile:'ram', scale:.94, pace:.90 },
  ironhide: { hue:0x8db9e8, reach:.32, leap:.10, profile:'ram', scale:1.06, pace:.80 },
  aegisaur: { hue:0x9ccdf5, reach:.30, leap:.06, profile:'ram', scale:1.12, pace:.70 },
  glimmo: { hue:0xffd98a, reach:.33, leap:.32, profile:'dive', scale:.92, pace:1.38, hover:.15 },
  halowl: { hue:0xf6cf7c, reach:.32, leap:.22, profile:'sweep', scale:1.00, pace:1.02 },
  prismane: { hue:0xffe2a8, reach:.36, leap:.24, profile:'ram', scale:1.10, pace:1.05 },
};
