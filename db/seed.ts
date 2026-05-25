import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function main() {
  console.log("Seeding CSRDReport database...");

  // Create admin user
  const [adminUser] = await db
    .insert(schema.users)
    .values({
      id: "admin-seed-001",
      name: "Admin CSRDReport",
      email: "admin@csrdreport.fr",
      role: "admin",
      company: "CSRDReport",
      jobTitle: "Administrateur",
    })
    .onConflictDoNothing()
    .returning();

  // Create demo users
  const demoUsers = await db
    .insert(schema.users)
    .values([
      {
        id: "demo-user-001",
        name: "Sophie Marchand",
        email: "sophie.marchand@demo.fr",
        role: "user",
        company: "Groupe Lacroix",
        jobTitle: "Directrice RSE",
      },
      {
        id: "demo-user-002",
        name: "Thomas Dupont",
        email: "thomas.dupont@demo.fr",
        role: "user",
        company: "Mécatech Industries",
        jobTitle: "DAF",
      },
    ])
    .onConflictDoNothing()
    .returning();

  // Subscriptions
  await db
    .insert(schema.subscriptions)
    .values([
      {
        userId: "demo-user-001",
        plan: "pro",
        reportsLimit: 5,
        status: "active",
        stripeSubscriptionId: "sub_demo_001",
        stripePriceId: "price_demo_pro",
        stripeCurrentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      {
        userId: "demo-user-002",
        plan: "free",
        reportsLimit: 1,
        status: "active",
      },
    ])
    .onConflictDoNothing();

  // Company profiles
  await db
    .insert(schema.companyProfiles)
    .values([
      {
        userId: "demo-user-001",
        name: "Groupe Lacroix SA",
        legalForm: "SA",
        naceCode: "28.22",
        sector: "Industrie manufacturière",
        employeeCount: 2400,
        revenue: "285000000",
        country: "FR",
        address: "15 rue de la Paix, 75002 Paris",
        website: "https://groupe-lacroix.fr",
        description: "Groupe industriel français spécialisé dans les équipements de manutention",
        reportingYear: 2024,
        sustainabilityOfficer: "Sophie Marchand",
      },
      {
        userId: "demo-user-002",
        name: "Mécatech Industries SAS",
        legalForm: "SAS",
        naceCode: "25.62",
        sector: "Travail des métaux",
        employeeCount: 280,
        revenue: "42000000",
        country: "FR",
        address: "Zone industrielle, 69800 Saint-Priest",
        reportingYear: 2024,
      },
    ])
    .onConflictDoNothing();

  // Demo reports
  const [report1] = await db
    .insert(schema.reports)
    .values([
      {
        userId: "demo-user-001",
        title: "Rapport CSRD 2024 — Groupe Lacroix",
        fiscalYear: 2024,
        status: "in_progress",
        completionPercentage: 65,
      },
      {
        userId: "demo-user-002",
        title: "Rapport CSRD 2024 — Mécatech Industries",
        fiscalYear: 2024,
        status: "draft",
        completionPercentage: 10,
      },
    ])
    .onConflictDoNothing()
    .returning();

  if (report1?.id) {
    // Report sections
    const sections: Array<{
      reportId: string;
      type: "general_information" | "double_materiality" | "e1_climate" | "s1_workforce" | "g1_governance";
      title: string;
      status: "approved" | "ai_generated" | "not_started";
      order: number;
      aiGenerated: boolean;
      content?: string;
    }> = [
      {
        reportId: report1.id,
        type: "general_information",
        title: "Informations générales sur l'entreprise",
        status: "approved",
        order: 1,
        aiGenerated: false,
        content: "Groupe Lacroix est un acteur majeur du secteur de la manutention industrielle...",
      },
      {
        reportId: report1.id,
        type: "double_materiality",
        title: "Analyse de double matérialité",
        status: "ai_generated",
        order: 2,
        aiGenerated: true,
        content: "L'analyse de double matérialité conduite en 2024 a identifié 8 enjeux matériels...",
      },
      {
        reportId: report1.id,
        type: "e1_climate",
        title: "E1 — Changement climatique",
        status: "ai_generated",
        order: 3,
        aiGenerated: true,
        content: "Scope 1 : 12 450 tCO2e. Scope 2 : 3 200 tCO2e. Objectif Net Zero 2040...",
      },
      {
        reportId: report1.id,
        type: "s1_workforce",
        title: "S1 — Main-d'œuvre propre",
        status: "ai_generated",
        order: 4,
        aiGenerated: true,
      },
      {
        reportId: report1.id,
        type: "g1_governance",
        title: "G1 — Gouvernance, risques et contrôle interne",
        status: "not_started",
        order: 5,
        aiGenerated: false,
      },
    ];

    await db.insert(schema.reportSections).values(sections).onConflictDoNothing();

    // ESG Metrics
    await db
      .insert(schema.esgMetrics)
      .values([
        {
          reportId: report1.id,
          category: "E",
          subcategory: "Climat",
          indicator: "Émissions Scope 1",
          value: "12450",
          unit: "tCO2e",
          year: 2024,
          source: "Bilan Carbone interne",
        },
        {
          reportId: report1.id,
          category: "E",
          subcategory: "Climat",
          indicator: "Émissions Scope 2",
          value: "3200",
          unit: "tCO2e",
          year: 2024,
          source: "Factures énergie",
        },
        {
          reportId: report1.id,
          category: "E",
          subcategory: "Énergie",
          indicator: "Consommation totale d'énergie",
          value: "45600",
          unit: "MWh",
          year: 2024,
          source: "Gestionnaire énergie",
        },
        {
          reportId: report1.id,
          category: "S",
          subcategory: "Emploi",
          indicator: "Effectif total (ETP)",
          value: "2387",
          unit: "ETP",
          year: 2024,
          source: "DRH",
        },
        {
          reportId: report1.id,
          category: "S",
          subcategory: "Santé-sécurité",
          indicator: "Taux de fréquence accidents",
          value: "2.4",
          unit: "TF",
          year: 2024,
          source: "CHSCT / Rapport AT",
        },
        {
          reportId: report1.id,
          category: "G",
          subcategory: "Gouvernance",
          indicator: "Part des femmes au CA",
          value: "42",
          unit: "%",
          year: 2024,
          source: "Rapport CA",
        },
      ])
      .onConflictDoNothing();
  }

  // Sample contact messages
  await db
    .insert(schema.contacts)
    .values([
      {
        name: "Marie Leclerc",
        email: "m.leclerc@example.fr",
        subject: "Question tarification Enterprise",
        message:
          "Bonjour, nous sommes un groupe de 5 filiales soumises à la CSRD. Pouvez-vous nous détailler l'offre Enterprise ?",
        sourcePage: "/contact",
      },
      {
        name: "Alain Bertrand",
        email: "a.bertrand@sme-france.fr",
        phone: "+33 4 72 00 00 00",
        subject: "Accompagnement PME CSRD 2025",
        message:
          "Notre PME sera concernée par la CSRD en 2025. Nous recherchons un outil pour nous aider. Avez-vous des démonstrations disponibles ?",
        sourcePage: "/contact",
      },
    ])
    .onConflictDoNothing();

  console.log("Seed complete!");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
