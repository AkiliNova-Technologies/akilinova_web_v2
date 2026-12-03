import Link from "next/link";
import { Building2, Palette, Shield, Plug, ServerCog } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const settingsSections = [
  {
    title: "Company",
    description: "Business profile, contact details, and company identity.",
    href: "/admin/dashboard/settings/company",
    icon: Building2,
  },
  {
    title: "Branding",
    description: "Logo, colors, theme, and public-facing brand assets.",
    href: "/admin/dashboard/settings/branding",
    icon: Palette,
  },
  {
    title: "Security",
    description: "Authentication, access rules, and security preferences.",
    href: "/admin/dashboard/settings/security",
    icon: Shield,
  },
  {
    title: "Integrations",
    description: "Connect external tools and third-party services.",
    href: "/admin/dashboard/settings/integrations",
    icon: Plug,
  },
  {
    title: "System",
    description: "Platform behavior, maintenance mode, and technical settings.",
    href: "/admin/dashboard/settings/system",
    icon: ServerCog,
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <Card className="rounded-2xl p-4 lg:p-6">
        <CardHeader className="px-0">
          <CardTitle className="text-2xl font-bold tracking-tight">
            Settings
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage how your admin platform behaves across the company.
          </p>
        </CardHeader>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {settingsSections.map((section) => {
            const Icon = section.icon;

            return (
              <Link
                key={section.href}
                href={section.href}
                className="rounded-2xl border bg-card p-5 transition hover:border-primary/40 hover:bg-muted/40"
              >
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-muted">
                  <Icon className="size-5 text-muted-foreground" />
                </div>

                <h2 className="font-semibold">{section.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {section.description}
                </p>
              </Link>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
