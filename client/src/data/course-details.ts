import { COURSES } from "@/data/courses";

type Lesson = { id: number; title: string; isFreePreview: boolean };
type Module = { id: number; title: string; lessons: Lesson[] };

const MODULE_TITLES = [
  "Foundations: What Scripture Says",
  "Putting It Into Practice",
  "Living It Out Long Term",
];

const LESSON_TITLES = [
  ["Welcome and course overview", "The heart behind the topic", "Key passages to know"],
  ["Step-by-step walkthrough", "Common mistakes to avoid", "Your personal action plan"],
  ["Building lasting habits", "Teaching others", "Next steps and encouragement"],
];

function buildModules(courseId: number): Module[] {
  return MODULE_TITLES.map((title, m) => ({
    id: courseId * 100 + m,
    title,
    lessons: LESSON_TITLES[m].map((lessonTitle, l) => ({
      id: courseId * 1000 + m * 10 + l,
      title: lessonTitle,
      isFreePreview: m === 0 && l < 2,
    })),
  }));
}

export function getStaticCourse(slug: string) {
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return null;
  return { ...course, modules: buildModules(course.id) };
}
