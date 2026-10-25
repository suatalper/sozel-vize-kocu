export type Course = "ekonomi" | "yonetim";
export type Source = {
  id: string;
  title: string;
  kind: "ders" | "ek";
  url?: string;
  description: string;
};
export type Lesson = {
  id: string;
  course: Course;
  title: string;
  subtitle: string;
  minutes: number;
  supplemental?: boolean;
  sourceIds: string[];
  locator: string;
  sections: { title: string; text: string }[];
  example: string;
  pitfall: string;
  terms: { term: string; definition: string }[];
  compare?: { left: string; right: string; rows: [string, string, string][] };
  written: { prompt: string; answer: string; criteria: string[] };
};
export type Question = {
  id: string;
  lessonId: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  origin: "özgün" | "vizeden uyarlama";
  difficulty: "Temel" | "Yorum" | "Ayırt etme";
};
export type StudyEvent = {
  id: string;
  kind: "read" | "attempt" | "bookmark" | "card";
  target: string;
  value: string;
  at: string;
};
