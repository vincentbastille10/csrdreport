import Link from "next/link";
import { FileText, Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  Produit: [
    { href: "/#features", label: "Fonctionnalités" },
    { href: "/#pricing", label: "Tarifs" },
    { href: "/#how-it-works", label: "Comment ça marche" },
    { href: "/dashboard", label: "Dashboard" },
  ],
  Ressources: [
    { href: "/contact", label: "Contact" },
    { href: "/#faq", label: "FAQ" },
    { href: "#", label: "Guide CSRD" },
    { href: "#", label: "Normes ESRS" },
  ],
  Légal: [
    { href: "/legal/privacy", label: "Politique de confidentialité" },
    { href: "/legal/terms", label: "Conditions d'utilisation" },
    { href: "/legal/cookies", label: "Cookies" },
    { href: "/contact", label: "Mentions légales" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-700/50 bg-[#0A0F1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                CSRD<span className="text-indigo-400">Report</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              La plateforme IA qui simplifie la conformité CSRD pour les entreprises
              européennes. Générez des rapports de durabilité professionnels en quelques heures.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://linkedin.com"
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-700/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} CSRDReport. Tous droits réservés.
          </p>
          <p className="text-sm text-slate-500">
            Conforme à la directive CSRD 2022/2464/UE &bull; ESRS v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
