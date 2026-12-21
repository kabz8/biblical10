import { useState } from "react";
import { CourseCard } from "@/components/course-card";
import type { Course } from "@shared/schema";

export const TRACKS = [
  { id: 1, title: "Foundations" },
  { id: 2, title: "Investing" },
  { id: 3, title: "Debt-free living" },
  { id: 4, title: "Generosity" },
];

export function CoursesSection({ courses }: { courses: Course[] }) {
  const [activeTrack, setActiveTrack] = useState<number | null>(null);
  const visible = activeTrack ? courses.filter((c) => c.trackId === activeTrack) : courses;

  return (
    <section id="courses" aria-labelledby="courses-heading" className="py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4 flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <p className="text-sm font-medium tracking-widest uppercase text-primary">Courses</p>
            <h2 id="courses-heading" className="text-4xl md:text-5xl font-black tracking-tight text-balance">
              Four tracks. One faithful path with finances.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Start with the foundations or jump to the track that meets you where you are.
            </p>
          </div>

          <div role="tablist" aria-label="Filter by track" className="flex flex-wrap gap-2">
            {[{ id: null as number | null, title: "All" }, ...TRACKS].map((t) => {
              const selected = activeTrack === t.id;
              return (
                <button
                  key={t.title}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTrack(t.id)}
                  className={`h-9 px-4 rounded-full text-sm font-medium border transition-colors ${
                    selected
                      ? "bg-foreground text-background border-foreground"
                      : "bg-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              trackTitle={TRACKS.find((t) => t.id === course.trackId)?.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
