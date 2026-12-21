import { db } from "./db";
import {
  tracks, courses, modules, lessons, enrollments, progress, profiles, activitySubmissions,
  type Track, type Course, type Module, type Lesson, type Enrollment, type Progress, type Profile,
  type ActivitySubmission, type InsertActivitySubmission
} from "@shared/schema";
import { z } from "zod";
import { createInsertSchema } from "drizzle-zod";
import { eq, and, asc, desc, inArray } from "drizzle-orm";

type InsertTrack = typeof tracks.$inferInsert;
type InsertCourse = typeof courses.$inferInsert;

export interface IStorage {
  // Profiles
  getProfile(userId: string): Promise<Profile | undefined>;
  
  // Tracks
  getTracks(): Promise<Track[]>;
  createTrack(track: InsertTrack): Promise<Track>;
  
  // Courses
  getCourses(): Promise<Course[]>;
  getCourseBySlug(slug: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  
  // Enrollments
  getEnrollments(userId: string): Promise<(Enrollment & { course: Course })[]>;
  createEnrollment(userId: string, courseId: number): Promise<Enrollment>;
  
  // Progress
  getProgress(userId: string): Promise<Progress[]>;
  markLessonComplete(userId: string, lessonId: number): Promise<Progress>;

  // Activity Submissions
  createActivitySubmission(submission: InsertActivitySubmission): Promise<ActivitySubmission>;
  getActivitySubmissions(type: string): Promise<ActivitySubmission[]>;
  getUserSubmissions(userId: string): Promise<ActivitySubmission[]>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(userId: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.userId, userId));
    return profile;
  }

  async getTracks(): Promise<Track[]> {
    return await db.select().from(tracks).orderBy(tracks.order);
  }

  async createTrack(track: InsertTrack): Promise<Track> {
    const [newTrack] = await db.insert(tracks).values(track).returning();
    return newTrack;
  }

  async getCourses(): Promise<Course[]> {
    return await db.select().from(courses);
  }

  async getCourseBySlug(slug: string): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.slug, slug));
    if (!course) return undefined;
    const courseModules = await db.select().from(modules).where(eq(modules.courseId, course.id)).orderBy(asc(modules.order));
    const moduleIds = courseModules.map((m) => m.id);
    const courseLessons = moduleIds.length
      ? await db.select().from(lessons).where(inArray(lessons.moduleId, moduleIds)).orderBy(asc(lessons.order))
      : [];
    return {
      ...course,
      modules: courseModules.map((m) => ({ ...m, lessons: courseLessons.filter((l) => l.moduleId === m.id) })),
    } as Course;
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    const [newCourse] = await db.insert(courses).values(course).returning();
    return newCourse;
  }

  async getEnrollments(userId: string): Promise<(Enrollment & { course: Course })[]> {
    const rows = await db
      .select({ enrollment: enrollments, course: courses })
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.userId, userId));
    return rows.map((row) => ({ ...row.enrollment, course: row.course }));
  }

  async createEnrollment(userId: string, courseId: number): Promise<Enrollment> {
    const [enrollment] = await db.insert(enrollments).values({
      userId,
      courseId,
    }).returning();
    return enrollment;
  }

  async getProgress(userId: string): Promise<Progress[]> {
    return await db.select().from(progress).where(eq(progress.userId, userId));
  }

  async markLessonComplete(userId: string, lessonId: number): Promise<Progress> {
    const [newProgress] = await db.insert(progress).values({
      userId,
      lessonId,
    }).returning();
    return newProgress;
  }

  async createActivitySubmission(submission: InsertActivitySubmission): Promise<ActivitySubmission> {
    const [newSubmission] = await db.insert(activitySubmissions).values(submission).returning();
    return newSubmission;
  }

  async getUserSubmissions(userId: string): Promise<ActivitySubmission[]> {
    return await db.select().from(activitySubmissions).where(eq(activitySubmissions.userId, userId)).orderBy(desc(activitySubmissions.submittedAt));
  }

  async getActivitySubmissions(type: string): Promise<ActivitySubmission[]> {
    return await db.select().from(activitySubmissions).where(eq(activitySubmissions.activityType, type)).orderBy(activitySubmissions.submittedAt);
  }
}

export const storage = new DatabaseStorage();
