import { pgTable, serial, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";

// USER TABLE
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 100 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).default("seeker"), // seeker or employer
  createdAt: timestamp("created_at").defaultNow(),
});

// JOBS TABLE
export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  company: varchar("company", { length: 150 }).notNull(),
  location: varchar("location", { length: 100 }),
  salary: integer("salary"),
  description: text("description"),
  postedBy: integer("posted_by").references(() => users.id), // foreign key to users table
  createdAt: timestamp("created_at").defaultNow(),
});
