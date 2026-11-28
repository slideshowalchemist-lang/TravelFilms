// One film for a whole stop.
//
// Some stops are filmed as a single video that walks through every site there (the New Kalabsha
// stop on Lake Nasser, say). Put that video here once, keyed by "region/group", and it appears on
// every site card in the group and once at the top of the group on the region page.
//
// A site card that has its own `videos` keeps them; the stop film is used for cards with none.
// To make a card's thumbnail jump to that site's part of the film, set `stopVideoStart` (seconds)
// in the card's Markdown file.

export interface StopVideo {
  /** YouTube video ID, e.g. "dQw4w9WgXcQ". Leave '' until the film is uploaded. */
  id: string;
  year?: number;
  label?: string;
}

export const STOP_VIDEOS: Record<string, StopVideo> = {
  // Kalabsha, Beit el-Wali, Garf Hussein, the Psamtek II stela, Qertassi and Dedun: one film.
  'lake-nasser/Kalabsha area': { id: '', year: 2026, label: 'New Kalabsha — all six sites' },
};

export const stopKey = (region: string, group?: string | null) => (group ? `${region}/${group}` : '');

/** The shared film for a stop, or null if there isn't one (or its ID hasn't been added yet). */
export function stopVideoFor(region: string, group?: string | null): StopVideo | null {
  const v = STOP_VIDEOS[stopKey(region, group)];
  return v && v.id ? v : null;
}
