import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  primaryKey,
  pgEnum,
  jsonb,
  decimal,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import type { AdapterAccountType } from "next-auth/adapters";

// ─── Enums ───────────────────────────────────────────────────────────────────
export const userRoleEnum = pgEnum("user_role", ["user", "admin"]);
export const planEnum = pgEnum("plan", ["free", "pro", "enterprise"]);
export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "active",
  "canceled",
  "incomplete",
  "incomplete_expired",
  "past_due",
  "trialing",
  "unpaid",
]);
export const reportStatusEnum = pgEnum("report_status", [
  "draft",
  "in_progress",
  "review",
  "completed",
  "published",
]);
export const sectionTypeEnum = pgEnum("section_type", [
  "general_information",
  "double_materiality",
  "e1_climate",
  "e2_pollution",
  "e3_water",
  "e4_biodiversity",
  "e5_resources",
  "s1_workforce",
  "s2_value_chain",
  "s3_communities",
  "s4_consumers",
  "g1_governance",
]);
export const sectionStatusEnum = pgEnum("section_status", [
  "not_started",
  "in_progress",
  "ai_generated",
  "reviewed",
  "approved",
]);

// ─── NextAuth tables ─────────────────────────────────────────────────────────
export const users = pgTable("users", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("email_verified", { mode: "date" }),
  image: text("image"),
  role: userRoleEnum("role").default("user").notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  company: text("company"),
  jobTitle: text("job_title"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

export const accounts = pgTable(
  "accounts",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (table) => [primaryKey({ columns: [table.provider, table.providerAccountId] })]
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.identifier, table.token] })]
);

// ─── Subscriptions ───────────────────────────────────────────────────────────
export const subscriptions = pgTable("subscriptions", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  stripeSubscriptionId: text("stripe_subscription_id").unique(),
  stripePriceId: text("stripe_price_id"),
  stripeCurrentPeriodEnd: timestamp("stripe_current_period_end", { mode: "date" }),
  status: subscriptionStatusEnum("status").default("active"),
  plan: planEnum("plan").default("free").notNull(),
  reportsLimit: integer("reports_limit").default(1).notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Company Profiles ────────────────────────────────────────────────────────
export const companyProfiles = pgTable("company_profiles", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  legalForm: text("legal_form"),
  naceCode: text("nace_code"),
  sector: text("sector"),
  employeeCount: integer("employee_count"),
  revenue: decimal("revenue", { precision: 15, scale: 2 }),
  country: text("country").default("FR"),
  address: text("address"),
  website: text("website"),
  description: text("description"),
  reportingYear: integer("reporting_year"),
  sustainabilityOfficer: text("sustainability_officer"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── CSRD Reports ────────────────────────────────────────────────────────────
export const reports = pgTable("reports", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  companyProfileId: text("company_profile_id").references(
    () => companyProfiles.id,
    { onDelete: "set null" }
  ),
  title: text("title").notNull(),
  fiscalYear: integer("fiscal_year").notNull(),
  status: reportStatusEnum("status").default("draft").notNull(),
  completionPercentage: integer("completion_percentage").default(0),
  publishedAt: timestamp("published_at", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Report Sections ─────────────────────────────────────────────────────────
export const reportSections = pgTable("report_sections", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  reportId: text("report_id")
    .notNull()
    .references(() => reports.id, { onDelete: "cascade" }),
  type: sectionTypeEnum("type").notNull(),
  title: text("title").notNull(),
  content: text("content"),
  aiGenerated: boolean("ai_generated").default(false),
  status: sectionStatusEnum("status").default("not_started").notNull(),
  order: integer("order").default(0),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── ESG Metrics ─────────────────────────────────────────────────────────────
export const esgMetrics = pgTable("esg_metrics", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  reportId: text("report_id")
    .notNull()
    .references(() => reports.id, { onDelete: "cascade" }),
  category: text("category").notNull(), // E, S, or G
  subcategory: text("subcategory"),
  indicator: text("indicator").notNull(),
  value: decimal("value", { precision: 20, scale: 4 }),
  unit: text("unit"),
  year: integer("year"),
  source: text("source"),
  notes: text("notes"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── AI Generations ──────────────────────────────────────────────────────────
export const aiGenerations = pgTable("ai_generations", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  reportId: text("report_id").references(() => reports.id, {
    onDelete: "set null",
  }),
  sectionId: text("section_id").references(() => reportSections.id, {
    onDelete: "set null",
  }),
  prompt: text("prompt"),
  model: text("model").default("claude-sonnet-4-6"),
  inputTokens: integer("input_tokens"),
  outputTokens: integer("output_tokens"),
  cacheReadTokens: integer("cache_read_tokens"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Contacts ────────────────────────────────────────────────────────────────
export const contacts = pgTable("contacts", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject"),
  message: text("message").notNull(),
  sourcePage: text("source_page"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Relations ───────────────────────────────────────────────────────────────
export const usersRelations = relations(users, ({ many, one }) => ({
  accounts: many(accounts),
  sessions: many(sessions),
  subscription: one(subscriptions, {
    fields: [users.id],
    references: [subscriptions.userId],
  }),
  reports: many(reports),
  companyProfiles: many(companyProfiles),
}));

export const reportsRelations = relations(reports, ({ one, many }) => ({
  user: one(users, { fields: [reports.userId], references: [users.id] }),
  companyProfile: one(companyProfiles, {
    fields: [reports.companyProfileId],
    references: [companyProfiles.id],
  }),
  sections: many(reportSections),
  metrics: many(esgMetrics),
}));

export const reportSectionsRelations = relations(reportSections, ({ one }) => ({
  report: one(reports, {
    fields: [reportSections.reportId],
    references: [reports.id],
  }),
}));
