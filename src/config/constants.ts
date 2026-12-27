/**
 * External companion app URLs for MedChamp V2.
 * Can be overridden locally via `.env.local` (e.g. VITE_ANATOLAB_URL=http://localhost:5174).
 */
export const ANATOLAB_URL =
  import.meta.env.VITE_ANATOLAB_URL || 'https://anatolab.medchamp-study.com';
