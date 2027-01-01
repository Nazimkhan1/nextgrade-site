/**
 * /paisa/ money guides — combines the split guide files (same page shape as sehat).
 * Order here = order of cards on the /paisa/ hub.
 */
import { PAGES as CIBIL } from './paisa-cibil.mjs';
import { PAGES as BACHAT } from './paisa-bachat.mjs';
import { PAGES as EMI } from './paisa-emi.mjs';
import { PAGES as TDS } from './paisa-tds.mjs';

export const PAGES = [...CIBIL, ...BACHAT, ...EMI, ...TDS];
