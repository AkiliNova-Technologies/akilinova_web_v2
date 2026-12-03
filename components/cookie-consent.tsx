"use client";

import * as React from "react";
import Button from "@/components/ui/button";

export function CookieConsent() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const consent = localStorage.getItem("akilinova_cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  function acceptCookies() {
    localStorage.setItem("akilinova_cookie_consent", "accepted");
    setVisible(false);
  }

  function rejectCookies() {
    localStorage.setItem("akilinova_cookie_consent", "rejected");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-2xl border bg-background p-4 shadow-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold">Cookie Preferences</h2>
          <p className="text-sm text-muted-foreground">
            We use essential cookies for authentication and optional cookies to
            improve analytics and user experience.
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={rejectCookies}>
            Reject
          </Button>
          <Button onClick={acceptCookies}>Accept</Button>
        </div>
      </div>
    </div>
  );
}
