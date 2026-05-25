import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  FileText,
  Zap,
  Shield,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Leaf,
  Users,
  Building2,
  Star,
  TrendingUp,
  Clock,
  Lock,
  Globe,
  ChevronRight,
  Sparkles,
  Award,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSRDReport — Générez vos rapports CSRD en quelques heures",
  description:
    "La plateforme IA pour créer des rapports CSRD conformes à la directive européenne 2022/2464/UE. Double matérialité, ESRS, indicateurs ESG — tout en quelques heures.",
};

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1a1040] to-[#0F172A]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24">
        <div className="max-w-5xl mx-auto text-center">
          {/* Pre-headline badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="h-4 w-4" />
            Conforme CSRD &bull; Directive 2022/2464/UE &bull; ESRS v1.0
          </div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6 animate-fade-in">
            Vos rapports{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              CSRD conformes
            </span>
            <br />
            en quelques heures
          </h1>

          <p className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10 animate-fade-in">
            CSRDReport utilise l&apos;IA pour générer automatiquement tous les chapitres
            de votre rapport de durabilité — double matérialité, indicateurs ESRS,
            données E/S/G — conforme à la directive européenne.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in">
            <Button asChild size="xl" variant="gradient" className="w-full sm:w-auto">
              <Link href="/login">
                Générer mon rapport gratuitement
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline" className="w-full sm:w-auto">
              <Link href="/#how-it-works">
                Voir comment ça marche
              </Link>
            </Button>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Aucune carte requise
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              1 rapport gratuit offert
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Conforme ESRS 2024
            </span>
          </div>

          {/* Hero image */}
          <div className="mt-16 relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-3xl" />
            <div className="relative rounded-2xl border border-slate-700/50 overflow-hidden shadow-2xl shadow-indigo-900/30">
              <Image
                src="https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=1200&q=80"
                alt="CSRDReport — Interface de rapport CSRD"
                width={1200}
                height={675}
                className="w-full"
                priority
              />
              {/* Overlay shimmer */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats Bar ─────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { value: "1 200+", label: "Entreprises clientes" },
    { value: "4 800+", label: "Rapports générés" },
    { value: "< 4h", label: "Temps de génération moyen" },
    { value: "98%", label: "Taux de conformité ESRS" },
  ];
  return (
    <section className="border-y border-slate-700/30 bg-slate-800/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Problem Section ───────────────────────────────────────────────────────────
function ProblemSection() {
  const problems = [
    {
      icon: Clock,
      title: "Des mois de travail manuel",
      desc: "Collecter les données ESG, consulter des cabinets de conseil, rédiger des centaines de pages — les entreprises passent 6 à 12 mois sur un seul rapport CSRD.",
    },
    {
      icon: Building2,
      title: "Expertise rare et coûteuse",
      desc: "Les experts CSRD/ESRS sont rares. Un accompagnement par cabinet coûte entre 30 000 € et 150 000 €, hors de portée pour les ETI et PME.",
    },
    {
      icon: Globe,
      title: "Normes complexes et évolutives",
      desc: "12 normes ESRS, des centaines d'indicateurs, la double matérialité — se tenir à jour et rester conforme relève d'un vrai casse-tête réglementaire.",
    },
  ];

  return (
    <section className="py-24 bg-[#0A0F1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="secondary" className="mb-4">Le problème</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            La conformité CSRD est un défi colossal
          </h2>
          <p className="text-xl text-slate-400">
            La directive CSRD s&apos;applique à plus de 50 000 entreprises européennes.
            La plupart ne savent pas par où commencer.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-8 hover:border-red-500/30 transition-colors group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-900/30 border border-red-800/30 mb-5 group-hover:bg-red-900/50 transition-colors">
                <p.icon className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{p.title}</h3>
              <p className="text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Solution Section ──────────────────────────────────────────────────────────
function SolutionSection() {
  const features = [
    "Génération IA de toutes les sections ESRS",
    "Double matérialité guidée pas à pas",
    "Indicateurs E1-E5, S1-S4, G1 automatisés",
    "Mise à jour automatique des normes",
    "Export PDF et Word professionnel",
    "Validation par juriste ESG intégrée",
  ];
  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge variant="default" className="mb-4">La solution</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Présentation de{" "}
              <span className="text-gradient">CSRDReport</span>
            </h2>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Notre plateforme IA analyse votre entreprise et génère automatiquement
              un rapport CSRD complet, conforme aux normes ESRS les plus récentes.
              Ce qui prenait des mois prend maintenant quelques heures.
            </p>
            <ul className="space-y-3 mb-8">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="h-5 w-5 text-indigo-400 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Button asChild variant="gradient" size="lg">
              <Link href="/login">
                Commencer maintenant
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-3xl" />
            <Image
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1024&q=80"
              alt="Interface CSRDReport — Génération de rapport CSRD"
              width={1024}
              height={768}
              className="relative rounded-2xl border border-slate-700/50 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: Building2,
      title: "Renseignez votre entreprise",
      desc: "Saisissez les informations de votre société : secteur, taille, pays, données financières et contacts ESG. Notre questionnaire guidé vous prend moins de 30 minutes.",
    },
    {
      number: "02",
      icon: BarChart3,
      title: "Importez vos données ESG",
      desc: "Téléversez vos indicateurs environnementaux, sociaux et de gouvernance. L'IA identifie les lacunes et vous guide pour compléter les données manquantes.",
    },
    {
      number: "03",
      icon: Zap,
      title: "L'IA génère votre rapport",
      desc: "Notre IA spécialisée rédige automatiquement toutes les sections ESRS, calcule la double matérialité et formate le rapport selon les standards européens.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#0A0F1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="secondary" className="mb-4">Comment ça marche</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            De zéro à rapport conforme en 3 étapes
          </h2>
          <p className="text-xl text-slate-400">
            Un processus guidé et intelligent, pensé pour les équipes non-expertes CSRD.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(100%-0.5rem)] w-full h-px bg-gradient-to-r from-indigo-500/50 to-transparent z-10" />
              )}
              <div className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-8 hover:border-indigo-500/30 transition-colors group">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl font-black text-indigo-500/20 leading-none">{step.number}</span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 border border-indigo-500/30 group-hover:bg-indigo-600/30 transition-colors">
                    <step.icon className="h-6 w-6 text-indigo-400" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Benefits Section ─────────────────────────────────────────────────────────
function BenefitsSection() {
  const benefits = [
    {
      icon: Zap,
      title: "100x plus rapide",
      desc: "Réduisez le temps de production de votre rapport CSRD de 6-12 mois à quelques jours grâce à l'automatisation IA.",
    },
    {
      icon: Shield,
      title: "Conformité garantie",
      desc: "Notre base de normes ESRS est mise à jour en temps réel. Chaque rapport est vérifié par rapport aux exigences réglementaires actuelles.",
    },
    {
      icon: Leaf,
      title: "Toutes les normes ESRS",
      desc: "Couvrez E1 à E5 (environnement), S1 à S4 (social) et G1 (gouvernance) avec des indicateurs pré-mappés et des explications contextuelles.",
    },
    {
      icon: BarChart3,
      title: "Double matérialité",
      desc: "Notre outil guidé calcule automatiquement la matérialité d'impact et la matérialité financière selon la méthodologie EFRAG.",
    },
    {
      icon: Users,
      title: "Collaboration d'équipe",
      desc: "Assignez des sections à différents collaborateurs, commentez, validez et suivez l'avancement en temps réel depuis un tableau de bord unique.",
    },
    {
      icon: Award,
      title: "Export professionnel",
      desc: "Générez des rapports PDF et Word avec votre charte graphique, prêts à être remis aux commissaires aux comptes et publiés.",
    },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge className="mb-4">Avantages</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            Tout ce dont vous avez besoin pour la conformité CSRD
          </h2>
          <p className="text-xl text-slate-400">
            CSRDReport combine expertise réglementaire et IA de pointe pour vous livrer
            un rapport clé en main.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-8 hover:border-indigo-500/30 hover:bg-slate-800/60 transition-all group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 border border-indigo-500/30 mb-5 group-hover:bg-indigo-600/30 transition-colors">
                <b.icon className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{b.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Feature image */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <div className="rounded-2xl overflow-hidden border border-slate-700/50">
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1024&q=80"
              alt="Analyse double matérialité CSRD"
              width={1024}
              height={768}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 bg-slate-800/60">
              <h3 className="font-semibold text-white mb-2">Analyse de double matérialité</h3>
              <p className="text-sm text-slate-400">Identifiez automatiquement vos enjeux matériels et priorisez vos actions ESG.</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-700/50">
            <Image
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1024&q=80"
              alt="Collaboration équipe CSRD"
              width={1024}
              height={768}
              className="w-full h-64 object-cover object-top"
            />
            <div className="p-6 bg-slate-800/60">
              <h3 className="font-semibold text-white mb-2">Workflow collaboratif</h3>
              <p className="text-sm text-slate-400">Implique tous les départements dans la collecte et validation des données CSRD.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sophie Marchand",
      role: "Directrice RSE, Groupe Lacroix (ETI, 2 400 salariés)",
      avatar: "SM",
      quote:
        "CSRDReport nous a permis de produire notre premier rapport CSRD en 6 semaines au lieu de 8 mois estimés par notre cabinet. La qualité est remarquable et le niveau de conformité ESRS est supérieur à ce qu'auraient fait des consultants externes.",
      stars: 5,
    },
    {
      name: "Thomas Dupont",
      role: "DAF, Mécatech Industries (PME, 280 salariés)",
      avatar: "TD",
      quote:
        "En tant que PME non cotée soumise à la CSRD en 2026, nous n'avions pas les ressources pour payer un cabinet à 80 000€. CSRDReport a été notre solution. Rapport généré, validé et transmis aux CAC en moins d'un mois.",
      stars: 5,
    },
    {
      name: "Camille Roux",
      role: "Responsable Développement Durable, Immovalor SA",
      avatar: "CR",
      quote:
        "La fonctionnalité de double matérialité est exceptionnelle. Elle m'a guidée à travers un processus que je ne maîtrisais pas du tout. Le rapport final est professionnel et nos auditeurs ont été impressionnés par sa qualité.",
      stars: 5,
    },
  ];

  return (
    <section className="py-24 bg-[#0A0F1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="secondary" className="mb-4">Témoignages</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            Ils ont simplifié leur conformité CSRD
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-8 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed flex-1 mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing Section ──────────────────────────────────────────────────────────
function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "0€",
      period: "/ mois",
      desc: "Pour découvrir CSRDReport et tester la génération IA.",
      features: [
        "1 rapport CSRD / an",
        "Sections de base (E1, S1, G1)",
        "Questionnaire guidé",
        "Export PDF",
        "Assistance par email",
      ],
      cta: "Commencer gratuitement",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "49€",
      period: "/ mois HT",
      desc: "Pour les PME et ETI soumises à la CSRD dès 2025.",
      badge: "Le plus populaire",
      features: [
        "5 rapports CSRD / an",
        "Toutes les normes ESRS (E1-E5, S1-S4, G1)",
        "Génération IA illimitée",
        "Double matérialité assistée",
        "Export PDF + Word",
        "Suivi de conformité en temps réel",
        "Support prioritaire",
      ],
      cta: "Démarrer l'essai Pro",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "199€",
      period: "/ mois HT",
      desc: "Pour les groupes et cabinets accompagnant plusieurs entités.",
      features: [
        "Rapports illimités",
        "Multi-entités & groupes",
        "Marque personnalisée",
        "Intégration API",
        "Validation par expert ESG",
        "Gestionnaire de compte dédié",
        "SLA & conformité garantie",
      ],
      cta: "Contacter les ventes",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge className="mb-4">Tarifs</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            Tarification simple et transparente
          </h2>
          <p className="text-xl text-slate-400">
            Démarrez gratuitement. Passez au plan Pro quand vous êtes prêt.
            Sans engagement, sans surprise.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 flex flex-col relative ${
                plan.highlighted
                  ? "border-indigo-500 bg-indigo-600/10 shadow-2xl shadow-indigo-900/30"
                  : "border-slate-700/40 bg-slate-800/40"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-indigo-600 text-white border-indigo-500">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-slate-400 text-sm">{plan.period}</span>
                </div>
                <p className="text-sm text-slate-400">{plan.desc}</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={plan.highlighted ? "gradient" : "outline"}
                size="lg"
                className="w-full"
              >
                <Link href="/login">{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
        <p className="text-center text-slate-500 text-sm mt-8">
          Tous les prix sont HT. TVA applicable selon législation en vigueur.
        </p>
      </div>
    </section>
  );
}

// ─── FAQ Section ──────────────────────────────────────────────────────────────
function FAQSection() {
  const faqs = [
    {
      q: "Ma société est-elle concernée par la CSRD ?",
      a: "La directive CSRD s'applique progressivement : aux grandes entreprises cotées (+500 salariés) depuis 2024, aux grandes entreprises non cotées (+250 salariés ou +40M€ CA) en 2025, et aux PME cotées en 2026. Plus de 50 000 entités européennes seront concernées.",
    },
    {
      q: "Quelle est la différence entre CSRD, ESRS et ESG ?",
      a: "La CSRD (Corporate Sustainability Reporting Directive) est la directive européenne qui impose le reporting. Les ESRS (European Sustainability Reporting Standards) sont les normes techniques à suivre (12 normes couvrant E, S, G). ESG est le terme générique pour Environnement, Social, Gouvernance.",
    },
    {
      q: "CSRDReport remplace-t-il un cabinet de conseil ESG ?",
      a: "CSRDReport accélère considérablement la production du rapport et réduit les coûts de 70 à 90%. Pour les situations complexes (groupes, sujets très spécifiques), une validation par expert reste recommandée. Notre plan Enterprise inclut une validation par un juriste ESG partenaire.",
    },
    {
      q: "Mes données sont-elles sécurisées ?",
      a: "Vos données sont hébergées sur des serveurs européens (EU-West), chiffrées en transit et au repos. Nous sommes conformes au RGPD et ne partageons jamais vos données avec des tiers. Chaque rapport est accessible uniquement par vous et vos collaborateurs autorisés.",
    },
    {
      q: "Combien de temps faut-il pour générer un rapport ?",
      a: "Avec CSRDReport, le temps de production moyen est de 2 à 5 jours (vs 6-12 mois sans outil). La génération IA d'une section prend moins de 2 minutes. La collecte des données est la principale variable selon la maturité ESG de votre entreprise.",
    },
    {
      q: "Le rapport généré sera-t-il accepté par les commissaires aux comptes ?",
      a: "Nos rapports suivent scrupuleusement les normes ESRS publiées par l'EFRAG et reconnues par la directive CSRD. Ils sont structurés pour faciliter l'audit par les CAC (commissaires aux comptes) qui sont désormais tenus de vérifier les rapports de durabilité.",
    },
    {
      q: "Puis-je essayer gratuitement avant de m'abonner ?",
      a: "Oui ! Le plan Starter est gratuit et vous permet de générer 1 rapport CSRD complet avec les sections E1, S1 et G1. Aucune carte bancaire n'est requise pour démarrer.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-[#0A0F1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="secondary" className="mb-4">FAQ</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            Questions fréquentes
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl border border-slate-700/40 bg-slate-800/40 px-6"
              >
                <AccordionTrigger className="text-base">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA Section ────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden border border-indigo-500/20 bg-gradient-to-br from-indigo-900/40 via-slate-800/60 to-purple-900/20 p-12 sm:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none" />
          <div className="relative z-10">
            <Badge className="mb-6 bg-indigo-500/20 text-indigo-300 border-indigo-500/30">
              Deadline CSRD 2025 — Ne prenez pas de retard
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
              Votre rapport CSRD commence aujourd&apos;hui
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Rejoignez 1 200+ entreprises qui ont simplifié leur conformité CSRD avec CSRDReport.
              Premier rapport gratuit, sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="xl" variant="gradient">
                <Link href="/login">
                  Générer mon rapport gratuitement
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link href="/contact">Parler à un expert</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              Sans carte bancaire &bull; 1 rapport offert &bull; Conforme ESRS 2024
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <BenefitsSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
