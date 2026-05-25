export type UserRole = "user" | "admin";
export type Plan = "free" | "pro" | "enterprise";
export type SubscriptionStatus =
  | "active"
  | "canceled"
  | "incomplete"
  | "incomplete_expired"
  | "past_due"
  | "trialing"
  | "unpaid";

export type ReportStatus =
  | "draft"
  | "in_progress"
  | "review"
  | "completed"
  | "published";

export type SectionType =
  | "general_information"
  | "double_materiality"
  | "e1_climate"
  | "e2_pollution"
  | "e3_water"
  | "e4_biodiversity"
  | "e5_resources"
  | "s1_workforce"
  | "s2_value_chain"
  | "s3_communities"
  | "s4_consumers"
  | "g1_governance";

export type SectionStatus =
  | "not_started"
  | "in_progress"
  | "ai_generated"
  | "reviewed"
  | "approved";

export interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  role: UserRole;
  stripeCustomerId: string | null;
  company: string | null;
  jobTitle: string | null;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  stripeSubscriptionId: string | null;
  stripePriceId: string | null;
  stripeCurrentPeriodEnd: Date | null;
  status: SubscriptionStatus | null;
  plan: Plan;
  reportsLimit: number;
}

export interface Report {
  id: string;
  userId: string;
  title: string;
  fiscalYear: number;
  status: ReportStatus;
  completionPercentage: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReportSection {
  id: string;
  reportId: string;
  type: SectionType;
  title: string;
  content: string | null;
  aiGenerated: boolean | null;
  status: SectionStatus;
  order: number | null;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export const SECTION_LABELS: Record<SectionType, string> = {
  general_information: "Informations générales",
  double_materiality: "Double matérialité",
  e1_climate: "E1 — Changement climatique",
  e2_pollution: "E2 — Pollution",
  e3_water: "E3 — Eau & ressources marines",
  e4_biodiversity: "E4 — Biodiversité",
  e5_resources: "E5 — Économie circulaire",
  s1_workforce: "S1 — Main-d'œuvre",
  s2_value_chain: "S2 — Chaîne de valeur",
  s3_communities: "S3 — Communautés touchées",
  s4_consumers: "S4 — Consommateurs",
  g1_governance: "G1 — Gouvernance",
};
