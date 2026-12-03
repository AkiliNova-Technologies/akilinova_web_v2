import type { ReactNode } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AdminProvider } from "@/components/providers/admin-provider";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <AdminProvider>
      <SidebarProvider>
        <AppSidebar variant="sidebar" />

        <SidebarInset>
          <SiteHeader />

          <main className="flex flex-1 flex-col bg-background">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </AdminProvider>
  );
}
