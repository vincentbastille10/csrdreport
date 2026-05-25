import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateProfile, signOutAction } from "@/server/actions/auth";
import { createPortalSession } from "@/server/actions/stripe";
import { PLANS } from "@/lib/stripe";
import { User, CreditCard, LogOut, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paramètres — CSRDReport",
  robots: { index: false },
};

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userSub = await db.query.subscriptions.findFirst({
    where: eq(subscriptions.userId, session.user.id),
  });

  const plan = userSub?.plan ?? "free";
  const planInfo = PLANS[plan];

  return (
    <div className="min-h-screen bg-[#0F172A]">
      <Navbar isLoggedIn={true} />
      <div className="pt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-2xl">
          <h1 className="text-3xl font-bold text-white mb-8">Paramètres</h1>

          {/* Profile section */}
          <div className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="h-5 w-5 text-indigo-400" />
              <h2 className="text-lg font-semibold text-white">Profil</h2>
            </div>
            <form action={updateProfile} className="space-y-4">
              <div>
                <Label htmlFor="name">Nom complet</Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={session.user.name ?? ""}
                  className="mt-1.5"
                  placeholder="Jean Dupont"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={session.user.email ?? ""}
                  disabled
                  className="mt-1.5 opacity-60"
                />
                <p className="text-xs text-slate-500 mt-1">L&apos;email est lié à votre compte Google.</p>
              </div>
              <div>
                <Label htmlFor="company">Entreprise</Label>
                <Input
                  id="company"
                  name="company"
                  className="mt-1.5"
                  placeholder="Acme Corp"
                />
              </div>
              <div>
                <Label htmlFor="jobTitle">Fonction</Label>
                <Input
                  id="jobTitle"
                  name="jobTitle"
                  className="mt-1.5"
                  placeholder="Directeur RSE"
                />
              </div>
              <Button type="submit" variant="gradient">
                Sauvegarder les modifications
              </Button>
            </form>
          </div>

          {/* Billing section */}
          <div className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="h-5 w-5 text-indigo-400" />
              <h2 className="text-lg font-semibold text-white">Abonnement</h2>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-700/30 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-white">{planInfo.name}</span>
                  <Badge variant={plan === "free" ? "secondary" : "default"}>
                    {plan === "free" ? "Gratuit" : "Actif"}
                  </Badge>
                </div>
                <div className="text-sm text-slate-400">
                  {plan === "free"
                    ? "1 rapport / an"
                    : userSub?.stripeCurrentPeriodEnd
                    ? `Renouvellement le ${new Date(userSub.stripeCurrentPeriodEnd).toLocaleDateString("fr-FR")}`
                    : "Abonnement actif"}
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                {planInfo.price === 0 ? "Gratuit" : `${planInfo.price}€/mois`}
              </div>
            </div>
            <ul className="space-y-2 mb-5">
              {planInfo.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            {plan === "free" ? (
              <Button variant="gradient" size="lg" className="w-full">
                Passer au plan Pro — 49€/mois
              </Button>
            ) : (
              <form action={createPortalSession}>
                <Button type="submit" variant="outline" className="w-full">
                  Gérer mon abonnement
                </Button>
              </form>
            )}
          </div>

          {/* Sign out */}
          <div className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-6">
            <div className="flex items-center gap-3 mb-4">
              <LogOut className="h-5 w-5 text-red-400" />
              <h2 className="text-lg font-semibold text-white">Déconnexion</h2>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Déconnectez-vous de votre compte CSRDReport.
            </p>
            <form action={signOutAction}>
              <Button type="submit" variant="outline" className="border-red-800/50 text-red-400 hover:bg-red-900/20 hover:border-red-700">
                <LogOut className="h-4 w-4" />
                Se déconnecter
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
