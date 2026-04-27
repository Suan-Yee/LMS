
import z from "zod";

export const courseLevel = ["Beginner", "Intermdiate", "Advenced"] as const;
export const courseStatus = ["Draft", "Published", "Archive"] as const;
export const courseCategories = [
  "WEB_DEV",
  "MOBILE_DEV",
  "DATA_SCIENCE",
  "MACHINE_LEARNING",
  "UI_UX",
  "CYBERSECURITY",
  "CLOUD_COMPUTING",
  "DEVOPS",
  "GAME_DEV",
  "PROGRAMMING_FUNDAMENTALS"
] as const

export const CourseSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .min(3, { error: "Title must be at least 3 characters" })
    .max(100, { error: "Title must not exceed 100 characters" }),

  description: z
    .string({ error: "Description is required" })
    .min(3, { error: "Description must be at least 3 characters" }),

  fileKey: z
    .string({ error: "File key is required" })
    .min(3, { error: "File key must be valid" }),

  price: z
    .number({ error: "Price must be a number" })
    .min(1, { error: "Price must be at least 1" }),

  duration: z
    .number({ error: "Duration must be a number" })
    .min(1, { error: "Duration must be at least 1 hour" })
    .max(500, { error: "Duration cannot exceed 500 hours" }),

  level: z.enum(courseLevel, {
    error: "Please select a valid course level",
  }),

  category: z.enum(courseCategories, {
    error: "Category is required."
  }),

  smallDescription: z
    .string({ error: "Short description is required" })
    .min(3, { error: "Short description must be at least 3 characters" })
    .max(200, { error: "Short description must not exceed 200 characters" }),

  slug: z
    .string({ error: "Slug is required" })
    .min(3, { error: "Slug must be at least 3 characters" }),

  status: z.enum(courseStatus, {
    error: "Please select a valid status",
  }),
})

export type CourseSchemaType = z.infer<typeof CourseSchema>