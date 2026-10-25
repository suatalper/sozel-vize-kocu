import { economics } from "./economics";
import { management } from "./management";
export { questions } from "./questions";
export { sources, scopeNotes } from "./sources";
export const lessons = [...economics, ...management].map((l) =>
  l.id === "e-istihdam"
    ? { ...l, sourceIds: [...l.sourceIds, "employment"] }
    : l,
);
export const courses = {
  ekonomi: {
    name: "Mühendislik Ekonomisi",
    short: "Ekonomi",
    description: "Kavramlar, piyasalar ve ekonomik kararlar",
    color: "orange",
  },
  yonetim: {
    name: "Yönetim ve Organizasyon",
    short: "Yönetim",
    description: "İlkeler, yönetim işlevleri ve teoriler",
    color: "purple",
  },
} as const;
export const cards = lessons.flatMap((l) =>
  l.terms.map((t, i) => ({ ...t, id: `${l.id}-card${i}`, lessonId: l.id })),
);
