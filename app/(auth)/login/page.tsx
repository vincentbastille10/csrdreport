import { Metadata } from "next";

export const dynamic = "force-dynamic";
import { signInWithGoogle } from "@/server/actions/auth";
import { FileText, ArrowLeft, Shield, Zap, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Connexion — CSRDReport",
  description: "Connectez-vous à CSRDReport pour accéder à votre espace de reporting CSRD.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col lg:flex-row">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-950 to-[#0F172A] p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-purple-600/5 pointer-events-none" />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5 mb-16">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">
              CSRD<span className="text-indigo-400">Report</span>
            </span>
          </Link>

          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white leading-tight">
              La conformité CSRD,{" "}
              <span className="text-gradient">simplifiée par l&apos;IA</span>
            </h2>

            <div className="space-y-5">
              {[
                {
                  icon: Zap,
                  title: "Génération instantanée",
                  desc: "Toutes vos sections ESRS rédigées en quelques heures",
                },
                {
                  icon: Shield,
                  title: "Conformité garantie",
                  desc: "Mise à jour automatique selon les normes EFRAG",
                },
                {
                  icon: Lock,
                  title: "Données sécurisées",
                  desc: "Hébergement EU, chiffrement bout-en-bout, RGPD conforme",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex-shrink-0">
                    <item.icon className="h-5 w-5 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="text-sm text-slate-400">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-500">
          &copy; {new Date().getFullYear()} CSRDReport &mdash; Conforme ESRS 2024
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
              <FileText className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-white">
              CSRD<span className="text-indigo-400">Report</span>
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Bienvenue</h1>
            <p className="text-slate-400">
              Connectez-vous pour accéder à votre espace de reporting CSRD
            </p>
          </div>

          {/* Sign in form */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/60 p-8 space-y-4">
            <form action={signInWithGoogle}>
              <Button type="submit" variant="outline" size="lg" className="w-full">
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Continuer avec Google
              </Button>
            </form>

            <div className="text-center text-xs text-slate-500 pt-2">
              En vous connectant, vous acceptez nos{" "}
              <Link href="/legal/terms" className="text-indigo-400 hover:underline">
                CGU
              </Link>{" "}
              et notre{" "}
              <Link href="/legal/privacy" className="text-indigo-400 hover:underline">
                politique de confidentialité
              </Link>
              .
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
