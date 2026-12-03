"use client";

import { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PermissionGuard } from "../auth/permission-guard";

interface SettingsPageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function SettingsPageLayout({
  title,
  description,
  children,
}: SettingsPageLayoutProps) {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <Card className="rounded-2xl p-4 lg:p-6">
        <CardHeader className="flex flex-row items-center gap-4 px-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleBack}
            className="h-10 w-10 rounded-xl bg-muted text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            <span className="sr-only">Go back</span>
          </Button>

          <div>
            <CardTitle className="text-2xl font-bold tracking-tight">
              {title}
            </CardTitle>

            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </CardHeader>

        <CardContent className="px-0">
          <PermissionGuard permission="settings.manage">
            {children}
          </PermissionGuard>
        </CardContent>
      </Card>
    </div>
  );
}
