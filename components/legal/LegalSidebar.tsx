"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Ban, Cookie, Database, FileText, LockKeyhole, Network, Scale, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

type LegalSection = {
  title: string;
};

interface LegalSidebarProps {
  sections: LegalSection[];
}

const legalLinks = [
  {
    label: "Legal Center",
    href: "/legal",
    icon: FileText,
  },
];

function getSectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function LegalSidebar({ sections }: LegalSidebarProps) {
  const [activeId, setActiveId] = useState("");

  const sectionItems = useMemo(
    () =>
      sections.map((section) => ({
        title: section.title,
        id: getSectionId(section.title),
      })),
    [sections]
  );

  useEffect(() => {
  const elements = sectionItems
    .map((section) => document.getElementById(section.id))
    .filter((element): element is HTMLElement => element !== null);

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting);

      if (visibleEntry?.target?.id) {
        setActiveId(visibleEntry.target.id);
      }
    },
    {
      rootMargin: "-120px 0px -60% 0px",
      threshold: 0.1,
    }
  );

  elements.forEach((element) => observer.observe(element));

  return () => {
    elements.forEach((element) => observer.unobserve(element));
  };
}, [sectionItems]);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-18 max-h-[calc(100vh-7rem)] overflow-hidden rounded-3xl border border-border/60 bg-background p-5 backdrop-blur-xl">
        <div className="mb-2 flex items-center justify-between gap-3">
          <div>
            <p className="text-base font-semibold text-foreground">Table Of Contents</p>
          </div>

          <span className="rounded-full bg-orange-500/10 px-2.5 py-1 text-xs font-semibold text-orange-700">
            {sections.length}
          </span>
        </div>

        <nav className="max-h-screen space-y-1 overflow-y-auto pr-1">
          {sectionItems.map((section) => {
            const isActive = activeId === section.id;

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={cn(
                  "group flex items-start gap-3 rounded-xl py-2 text-sm transition-all",
                  isActive
                    ? "text-orange-700"
                    : "text-muted-foreground hover:text-orange-700"
                )}
              >
                <span
                  className={cn(
                    "mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                    isActive
                      ? "bg-orange-500"
                      : "bg-muted-foreground/50 group-hover:bg-orange-500"
                  )}
                />

                <span className="leading-5 line-clamp-1 text-wrap">{section.title}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-border/70 pt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Legal Pages
          </p>

          <div className="space-y-1.5">
            {legalLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl text-sm text-muted-foreground transition-all hover:bg-background hover:text-orange-700"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground transition-colors group-hover:bg-orange-500/10 group-hover:text-orange-700">
                    <Icon className="size-4" />
                  </span>

                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}