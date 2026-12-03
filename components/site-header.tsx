"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Grip,
} from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Button from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { icons } from "@/assets/images";
import Image from "next/image";
import { NotificationBell } from "@/components/notifications/notification-bell"

const routeNames: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/dashboard/projects": "Projects",
  "/admin/dashboard/tasks": "Tasks",
  "/admin/dashboard/kanban": "Kanban Board",
  "/admin/dashboard/calendar": "Calendar",
  "/admin/dashboard/leads": "Leads",
  "/admin/dashboard/clients": "Clients",
  "/admin/dashboard/messages": "Messages",
  "/admin/dashboard/blogs": "Blogs",
  "/admin/dashboard/portfolio": "Portfolio",
  "/admin/dashboard/contacts": "Contact Forms",
  "/admin/dashboard/faqs": "FAQs",
  "/admin/dashboard/analytics": "Analytics",
  "/admin/dashboard/search": "Search",
  "/admin/dashboard/settings": "Settings",
  "/admin/dashboard/notifications": "Notifications",
};

function formatSegment(segment: string) {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getPageName(pathname: string) {
  const cleanPath =
    pathname.endsWith("/") && pathname.length > 1
      ? pathname.slice(0, -1)
      : pathname;

  if (routeNames[cleanPath]) return routeNames[cleanPath];

  const matchedRoute = Object.keys(routeNames)
    .sort((a, b) => b.length - a.length)
    .find((route) => cleanPath.startsWith(route));

  if (matchedRoute) {
    const remaining = cleanPath
      .replace(matchedRoute, "")
      .split("/")
      .filter(Boolean);

    if (remaining.length > 0) {
      const last = remaining[remaining.length - 1];

      if (/^\d+$/.test(last) || /^[a-f0-9-]{36}$/i.test(last)) {
        return `${routeNames[matchedRoute]} Details`;
      }

      return formatSegment(last);
    }

    return routeNames[matchedRoute];
  }

  return "Dashboard";
}

const companyApps = [
  {
    name: "Slack",
    description: "Team communication",
    href: "https://slack.com",
    icon: icons.SlackIcon,
  },
  {
    name: "Figma",
    description: "UI/UX design",
    href: "https://figma.com",
    icon: icons.FigmaIcon,
  },
  {
    name: "Gmail",
    description: "Email & communication",
    href: "https://mail.google.com",
    icon: icons.GmailIcon,
  },
  {
    name: "Meet",
    description: "Video meetings",
    href: "https://meet.google.com",
    icon: icons.MeetIcon,
  },
];

interface SiteHeaderProps {
  label?: string;
}

export function SiteHeader({ label }: SiteHeaderProps) {
  const pathname = usePathname();
  const pageName = label || getPageName(pathname);

  return (
    <header className="sticky top-0 z-40 flex min-h-16 shrink-0 items-center border-b border-border/70 bg-background backdrop-blur-xl">
      <div className="flex w-full items-center gap-3 px-4 lg:px-6">
        <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-primary" />

        <Separator orientation="vertical" className="h-5" />

        <div className="flex flex-col leading-tight">
          <h1 className="text-base font-bold text-foreground">{pageName}</h1>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <NotificationBell /> 

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-primary"
              >
                <Grip className="size-6" />
                <span className="sr-only">Company applications</span>
              </Button>
            </PopoverTrigger>

            <PopoverContent
              align="end"
              sideOffset={14}
              className="w-90 rounded-2xl border-border/70 p-3 shadow-lg"
            >
              <div className="mb-3 px-1">
                <h2 className="text-sm font-bold text-foreground">
                  Company Apps
                </h2>
                <p className="text-xs text-muted-foreground">
                  Quick access to tools used by AkiliNova.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {companyApps.map((app) => {
                  return (
                    <Link
                      key={app.name}
                      href={app.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl flex flex-col items-center border border-border/60 bg-card p-3 transition-colors hover:border-sidebar-primary/40 hover:bg-sidebar-accent"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex size-10 items-center justify-center rounded-lg text-muted-foreground group-hover:text-sidebar-primary-foreground">
                          <Image
                            src={app.icon}
                            alt={`${app.name} icon`}
                            className="size-6"
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}
