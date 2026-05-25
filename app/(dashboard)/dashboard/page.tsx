import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { reports, subscriptions, companyProfiles } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Plus,
  BarChart3,
  CheckCircle2,
  Clock,
  TrendingUp,
  ArrowRight,
  Zap,
  Building2,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import { PLANS } from "@/lib/stripe";
import { createCheckoutSession } from "@/server/actions/stripe";

export const metadata: Metadata = {
  title: "Dashboard — CSRDReport",
  robots: { index: false },
};

const statusConfig = {
  draft: { label: "Brouillon", variant: "secondary" as const, icon: Clock },
  in_progress: { label: "En cours", variant: "warning" as const, icon: TrendingUp },
  review: { label: "En révision", variant: "warning" as const, icon: FileText },
  completed: { label: "Complété", variant: "success" as const, icon: CheckCircle2 },
  published: { label: "Publié", variant: "default" as const, icon: CheckCircle2 },
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [userReports, userSub, userProfile] = await Promise.all([
    db.query.reports.findMany({
      where: eq(reports.userId, session.user.id),
      orderBy: [desc(reports.updatedAt)],
      limit: 10,
    }),
    db.query.subscriptions.findFirst({
      where: eq(subscriptions.userId, session.user.id),
    }),
    db.query.companyProfiles.findFirst({
      where: eq(companyProfiles.userId, session.user.id),
    }),
  ]);

  const plan = userSub?.plan ?? "free";
  const reportsLimit = userSub?.reportsLimit ?? 1;
  const planInfo = PLANS[plan];

  const stats = [
    {
      label: "Rapports créés",
      value: userReports.length,
      icon: FileText,
      sub: `${reportsLimit === 999 ? "∞" : reportsLimit} max sur votre plan`,
    },
    {
      label: "Rapports complétés",
      value: userReports.filter((r) => r.status === "completed" || r.status === "published").length,
      icon: CheckCircle2,
      sub: "Prêts à publier",
    },
    {
      label: "Plan actuel",
      value: planInfo.name,
      icon: BarChart3,
      sub: plan === "free" ? "Passer au Pro" : "Actif",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F172A]">
      <Navbar isLoggedIn={true} />
      <div className="pt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">
                Bonjour, {session.user.name?.split(" ")[0] ?? "Utilisateur"} 👋
              </h1>
              <p className="text-slate-400">
                Gérez vos rapports CSRD et suivez votre conformité ESG
              </p>
            </div>
            <Button variant="gradient" size="lg">
              <Plus className="h-5 w-5" />
              Nouveau rapport
            </Button>
          </div>

          {/* Upgrade banner */}
          {plan === "free" && (
            <div className="mb-8 rounded-2xl border border-indigo-500/30 bg-indigo-900/20 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-white mb-1">
                    Passez au plan Pro pour débloquer toutes les sections ESRS
                  </div>
                  <div className="text-sm text-slate-400">
                    Génération IA illimitée, double matérialité, export Word — dès 49€/mois
                  </div>
                </div>
              </div>
              <form action={createCheckoutSession.bind(null, "pro")}>
                <Button type="submit" variant="gradient" size="sm" className="flex-shrink-0">
                  Passer au Pro
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </div>
          )}

          {/* Stats */}
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-700/40 bg-slate-800/50 p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-slate-400">{stat.label}</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/20">
                    <stat.icon className="h-4 w-4 text-indigo-400" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Company profile prompt */}
          {!userProfile && (
            <div className="mb-8 rounded-2xl border border-slate-600/40 bg-slate-800/40 p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700">
                <Building2 className="h-6 w-6 text-slate-300" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-white mb-1">
                  Complétez le profil de votre entreprise
                </div>
                <div className="text-sm text-slate-400">
                  Renseignez vos informations pour générer un rapport CSRD personnalisé
                </div>
              </div>
              <Button variant="outline" size="sm">
                Compléter
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Reports list */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-5">Mes rapports CSRD</h2>
            {userReports.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-600/50 bg-slate-800/20 p-12 text-center">
                <FileText className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-300 mb-2">
                  Aucun rapport pour le moment
                </h3>
                <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                  Créez votre premier rapport CSRD et commencez la génération assistée par IA.
                </p>
                <Button variant="gradient">
                  <Plus className="h-5 w-5" />
                  Créer mon premier rapport
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {userReports.map((report) => {
                  const status = statusConfig[report.status];
                  return (
                    <div
                      key={report.id}
                      className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-slate-600/60 transition-colors"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 flex-shrink-0">
                          <FileText className="h-5 w-5 text-indigo-400" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate">{report.title}</div>
                          <div className="text-sm text-slate-400">
                            Exercice {report.fiscalYear} &bull; Modifié le{" "}
                            {new Date(report.updatedAt).toLocaleDateString("fr-FR")}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 min-w-[120px]">
                          <Progress value={report.completionPercentage ?? 0} className="h-1.5" />
                          <span className="text-xs text-slate-400 w-8">
                            {report.completionPercentage ?? 0}%
                          </span>
                        </div>
                        <Badge variant={status.variant}>
                          {status.label}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          Ouvrir
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
