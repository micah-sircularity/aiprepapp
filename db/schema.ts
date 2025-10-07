import { pgTable, text, serial, integer, timestamp } from 'drizzle-orm/pg-core'
import { InferSelectModel, InferInsertModel } from 'drizzle-orm'

export const posts = pgTable('posts', {
  id: serial().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
  authorId: text().notNull(),
})

export const challenges = pgTable('challenges', {
  id: serial().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  difficulty: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  createdBy: text().notNull(),
})

export const submissions = pgTable('submissions', {
  id: serial().primaryKey(),
  userId: text().notNull(),
  challengeId: integer().references(() => challenges.id).notNull(),
  code: text().notNull(),
  status: text().notNull(),
  submittedAt: timestamp().defaultNow().notNull(),
})

export type Challenge = InferSelectModel<typeof challenges>
export type NewChallenge = InferInsertModel<typeof challenges>
export type Submission = InferSelectModel<typeof submissions>
export type NewSubmission = InferInsertModel<typeof submissions>
