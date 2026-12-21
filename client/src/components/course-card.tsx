import { Link } from "wouter";
import { ArrowRight, Clock } from "lucide-react";
import type { Course } from "@shared/schema";
import { useTranslation } from "react-i18next";

export function CourseCard({ course, trackTitle }: { course: Course; trackTitle?: string }) {
  const { t } = useTranslation();
  const price = course.price === 0 ? t("course.free") : `$${(course.price / 100).toFixed(0)}`;

  return (
    <Link href={`/courses/${course.slug}`} className="group flex flex-col bg-card rounded-2xl overflow-hidden border hover:border-primary/50 transition-colors">
      <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={course.imageUrl || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"}
          alt=""
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-widest">
          <span className="text-primary">{trackTitle ?? "Course"}</span>
          <span className="text-muted-foreground capitalize">{course.level}</span>
        </div>
        <h3 className="text-xl font-bold leading-snug text-balance">{course.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{course.description}</p>

        <div className="flex items-center gap-4 text-sm mt-auto pt-5 border-t">
          {course.duration && (
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {course.duration}
            </span>
          )}
          <span className="font-bold">{price}</span>
          <span className="ml-auto flex items-center gap-1 font-bold text-primary">
            View <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
