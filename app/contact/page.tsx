"use client";
import { useState } from "react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Send, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || undefined,
      subject: (formData.get("subject") as string) || undefined,
      message: formData.get("message") as string,
      sourcePage: "/contact",
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error ?? "Une erreur s'est produite.");
        setStatus("error");
      } else {
        setStatus("success");
      }
    } catch {
      setErrorMsg("Impossible d'envoyer le message. Réessayez.");
      setStatus("error");
    }
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-[#0F172A]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Contact</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Parlons de votre conformité CSRD
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Notre équipe d&apos;experts CSRD est disponible pour répondre à vos questions
                et vous accompagner.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Comment pouvons-nous vous aider&nbsp;?
                  </h2>
                  <div className="space-y-5">
                    {[
                      { icon: Mail, title: "Email", value: "contact@csrdreport.fr" },
                      { icon: MapPin, title: "Siège", value: "Paris, France (EU)" },
                      {
                        icon: Clock,
                        title: "Disponibilité",
                        value: "Lundi–Vendredi, 9h–18h CET",
                      },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex-shrink-0">
                          <item.icon className="h-5 w-5 text-indigo-400" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-300">{item.title}</div>
                          <div className="text-slate-400">{item.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-6">
                  <h3 className="font-semibold text-white mb-3">
                    Besoin d&apos;aide urgente ?
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    Les clients Pro et Enterprise bénéficient d&apos;un support prioritaire
                    avec un temps de réponse garanti sous 4 heures ouvrées.
                  </p>
                  <Button variant="gradient" size="sm">
                    Voir les plans Premium
                  </Button>
                </div>
              </div>

              {/* Form */}
              <div className="rounded-2xl border border-slate-700/40 bg-slate-800/40 p-8">
                {status === "success" ? (
                  <div className="text-center py-8">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-900/30 border border-emerald-700/30 mx-auto mb-5">
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Message envoyé !
                    </h3>
                    <p className="text-slate-400">
                      Nous vous répondrons dans les prochaines heures ouvrées.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nom *</Label>
                        <Input id="name" name="name" required className="mt-1.5" placeholder="Jean Dupont" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" name="email" type="email" required className="mt-1.5" placeholder="jean@company.fr" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Téléphone (optionnel)</Label>
                      <Input id="phone" name="phone" type="tel" className="mt-1.5" placeholder="+33 6 00 00 00 00" />
                    </div>
                    <div>
                      <Label htmlFor="subject">Sujet</Label>
                      <Input id="subject" name="subject" className="mt-1.5" placeholder="Question sur la conformité CSRD" />
                    </div>
                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        className="mt-1.5"
                        placeholder="Décrivez votre besoin ou votre question..."
                      />
                    </div>

                    {status === "error" && (
                      <p className="text-sm text-red-400">{errorMsg}</p>
                    )}

                    {/* RGPD notice */}
                    <p className="text-xs text-slate-500">
                      Vos données sont utilisées uniquement pour répondre à votre demande.
                      Conformément au RGPD, vous pouvez demander leur suppression à tout moment.
                    </p>

                    <Button
                      type="submit"
                      variant="gradient"
                      size="lg"
                      className="w-full"
                      disabled={status === "loading"}
                    >
                      {status === "loading" ? (
                        "Envoi en cours..."
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Envoyer le message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
