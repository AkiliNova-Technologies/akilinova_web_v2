"use client";

import * as React from "react";
import {
  IconBriefcase,
  IconCalendar,
  IconChartBar,
  IconDashboard,
  IconFileText,
  IconHelp,
  IconInnerShadowTop,
  IconLayoutKanban,
  IconMail,
  IconMessageCircle,
  IconSearch,
  IconSettings,
  IconUsers,
  IconClipboardList,
  IconFolder,
  IconTargetArrow,
  IconUserShield,
  IconBuildingCommunity,
  IconActivity,
  IconUsersGroup,
  IconPhoto,
} from "@tabler/icons-react";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavSection } from "@/components/nav-section";
import { NavUser } from "@/components/nav-user";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useCurrentAdmin } from "@/hooks/use-current-admin";

const data = {
  user: {
    name: "Albert Watbin",
    email: "admin@akilinova.com",
    avatar: "/avatars/user.jpg",
  },

  navMain: [
    {
      title: "Dashboard",
      url: "/admin/dashboard",
      icon: IconDashboard,
      exact: true,
    },
  ],

  workspaceItems: [
    {
      title: "Projects",
      url: "/admin/dashboard/projects",
      icon: IconBriefcase,
    },
    {
      title: "Tasks",
      url: "/admin/dashboard/tasks",
      icon: IconClipboardList,
    },
    {
      title: "Kanban",
      url: "/admin/dashboard/kanban",
      icon: IconLayoutKanban,
    },
    {
      title: "Calendar",
      url: "/admin/dashboard/calendar",
      icon: IconCalendar,
    },
  ],

  crmItems: [
    {
      title: "Leads",
      url: "/admin/dashboard/leads",
      icon: IconTargetArrow,
    },
    {
      title: "Clients",
      url: "/admin/dashboard/clients",
      icon: IconUsers,
    },
    {
      title: "Messages",
      url: "/admin/dashboard/messages",
      icon: IconMessageCircle,
    },
  ],

  cmsItems: [
  {
    title: "Blogs",
    url: "/admin/dashboard/blogs",
    icon: IconFileText,
  },
  {
    title: "Portfolio",
    url: "/admin/dashboard/portfolio",
    icon: IconFolder,
  },
  {
    title: "Media Library",
    url: "/admin/dashboard/media",
    icon: IconPhoto,
  },
  {
    title: "Contact Forms",
    url: "/admin/dashboard/contacts",
    icon: IconMail,
  },
  {
    title: "FAQs",
    url: "/admin/dashboard/faqs",
    icon: IconHelp,
  },
],

  adminItems: [
    {
      title: "Users",
      url: "/admin/dashboard/users",
      icon: IconUsers,
    },
    {
      title: "Teams",
      url: "/admin/dashboard/team",
      icon: IconUsersGroup,
      exact: true,
    },
    {
      title: "Roles",
      url: "/admin/dashboard/team/roles",
      icon: IconUserShield,
    },
    {
      title: "Departments",
      url: "/admin/dashboard/team/departments",
      icon: IconBuildingCommunity,
    },
    {
      title: "Activity Logs",
      url: "/admin/dashboard/team/activity",
      icon: IconActivity,
    },
  ],

  navSecondary: [
    {
      title: "Analytics",
      url: "/admin/dashboard/analytics",
      icon: IconChartBar,
    },
    {
      title: "Settings",
      url: "/admin/dashboard/settings",
      icon: IconSettings,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useCurrentAdmin();

  const sidebarUser = {
    name: user?.name ?? "Admin User",
    email: user?.email ?? "admin@akilinova.com",
    avatar: user?.avatar ?? "",
  };

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="/admin/dashboard">
                <span className="text-base font-semibold">
                  AkiliNova Technologies
                </span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />

        <NavSection title="Workspace" items={data.workspaceItems} />
        <NavSection title="Pipeline" items={data.crmItems} />
        <NavSection title="Content" items={data.cmsItems} />
        <NavSection title="Administration" items={data.adminItems} />

        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={sidebarUser} />
      </SidebarFooter>
    </Sidebar>
  );
}
