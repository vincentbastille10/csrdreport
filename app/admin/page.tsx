import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getAllUsers } from "@/server/queries/users";
import { db } from "@/lib/db";
import { reports, subscriptions, contacts } from "@/db/schema";
import { count } from "drizzle-orm";
import { Navbar } from "@/components/shared/navbar";
import { Badge } from "@/components/ui/badge";
import { Users, FileText, CreditCard, MessageSquare } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — CSRDReport",
  robots: { index: false },
};

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "admin") {
    redirect("/dashboard");
  }

  const [allUsers, reportCount, subCount, contactCount] = await Promise.all([
    getAllUsers(),
    db.select({ count: count() }).from(reports),
    db.select({ count: count() }).from(subscriptions),
    db.select({ count: count() }).from(contacts),
  ]);

  const stats = [
    { label: "Utilisateurs", value: allUsers.length, icon: Users },
    { label: "Rapports créés", value: reportCount[0].count, icon: FileText },
    { label: "Abonnés payants", value: subCount[0].count, icon: CreditCard },
    { label: "Messages contact", value: contactCount[0].count, icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-[#0F172A]">
      <Navbar isLoggedIn={true} />
      <div className="pt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-3 mb-10">
            <h1 className="text-3xl font-bold text-white">Administration</h1>
            <Badge>Admin</Badge>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-700/40 bg-slate-800/50 p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-slate-400">{stat.label}</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/20">
                    <stat.icon className="h-4 w-4 text-indigo-400" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Users table */}
          <div className="rounded-2xl border border-slate-700/40 bg-slate-800/40 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-700/40">
              <h2 className="text-lg font-semibold text-white">Utilisateurs récents</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700/40">
                    {["Nom", "Email", "Rôle", "Plan", "Inscrit le"].map((h) => (
                      <th key={h} className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/30">
                  {allUsers.slice(0, 20).map((user) => (
                    <tr key={user.id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="px-6 py-4 text-slate-100">{user.name ?? "—"}</td>
                      <td className="px-6 py-4 text-slate-400">{user.email}</td>
                      <td className="px-6 py-4">
                        <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={user.subscription?.plan === "free" || !user.subscription ? "secondary" : "success"}>
                          {user.subscription?.plan ?? "free"}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-400">
                        {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
