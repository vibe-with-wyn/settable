export interface ReleaseNote {
  date: string;
  titleKey: string;
  contentKey: string;
}

export const releaseNotes: ReleaseNote[] = [
  {
    date: "2026-12-30",
    titleKey: "release_notes.notes.note_2026_12_10.title",
    contentKey: "release_notes.notes.note_2026_12_10.content",
  },
  {
    date: "2026-12-29",
    titleKey: "release_notes.notes.note_2026_03_23.title",
    contentKey: "release_notes.notes.note_2026_03_23.content",
  },
  {
    date: "2026-12-28",
    titleKey: "release_notes.notes.note_2025_10_29.title",
    contentKey: "release_notes.notes.note_2025_10_29.content",
  },
];
