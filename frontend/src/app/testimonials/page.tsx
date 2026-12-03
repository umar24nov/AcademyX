"use client";

import { GraduationCap, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { SiteFooter } from "@/components/marketing/site-footer";

const team = [
  {
    name: "Mohd Umar",
    roll: "CU23220175",
    initials: "MU",
    role: "Super Admin",
    focus:
      "Platform administration, tenant onboarding, subscription plans, platform-wide analytics and deployment.",
  },
  {
    name: "Abdul Malik",
    roll: "CU23250541",
    initials: "AM",
    role: "Institute Admin",
    focus:
      "Institute operations, courses, batches, attendance, fee collection, staff management and reports.",
  },
  {
    name: "Amir Humza",
    roll: "CU23250493",
    initials: "AH",
    role: "Teacher",
    focus:
      "Live classes, assignments, examinations, study material, attendance and student progress tracking.",
  },
  {
    name: "Faraz",
    roll: "CU23250142",
    initials: "F",
    role: "Student",
    focus:
      "Enrolled courses, live classes, results, fee status, study material and institute communication.",
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <MarketingHeader />
      <section className="border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-20 md:py-24 text-center">
          <Badge className="mb-6">
            <Sparkles className="h-3.5 w-3.5 mr-1" />
            The team
          </Badge>
          <h1 className="font-bold text-4xl md:text-6xl tracking-tight text-text-heading max-w-3xl mx-auto leading-[1.1]">
            Built by four students, for coaching institutes
          </h1>
          <p className="mt-6 text-lg text-text-muted max-w-2xl mx-auto">
            The Coaching Management Platform is a B.Tech Computer Science project by four
            teammates at COER University, Roorkee.
          </p>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.roll}
              className="rounded-xl border border-border-subtle bg-surface p-6 flex flex-col"
            >
              <div className="h-12 w-12 rounded-full bg-primary-container/20 text-primary flex items-center justify-center font-semibold">
                {member.initials}
              </div>
              <div className="mt-4">
                <h2 className="font-semibold text-text-heading">{member.name}</h2>
                <p className="text-xs font-mono text-text-muted mt-0.5">{member.roll}</p>
                <p className="text-sm text-primary mt-2">{member.role}</p>
              </div>
              <p className="mt-3 text-sm text-text-muted leading-relaxed flex-1">
                {member.focus}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-border-subtle bg-surface-container-low p-6 flex gap-4">
          <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-text-muted leading-relaxed">
            Project guide: <span className="font-medium text-text-heading">Mr. Vaibhav Kumar</span>,
            Assistant Professor, Department of Computer Science &amp; Engineering, COER
            University.
          </p>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
