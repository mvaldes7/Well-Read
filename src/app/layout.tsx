import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";
import UserMenu from "@/components/UserMenu";
import SidebarStreak from "@/components/SidebarStreak";
import ReminderTapListener from "@/components/ReminderTapListener";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Well-Read", template: "%s · Well-Read" },
  description: "Learn foundational subjects: history, philosophy, the arts and poetry.",
  applicationName: "Well-Read",
  // iPhone "Add to Home Screen": apple-mobile-web-app-title + standalone launch.
  // Icons come from the file conventions (app/icon.svg, app/apple-icon.png, app/favicon.ico)
  // and app/manifest.ts; their paths are allow-listed in src/lib/auth/logic.mjs.
  appleWebApp: { capable: true, title: "Well-Read", statusBarStyle: "black" },
};

// Matches the sidebar header (--header-bg) in light and dark mode so the browser/OS chrome blends in.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#232326" },
    { media: "(prefers-color-scheme: dark)", color: "#38363e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <ReminderTapListener />
        <div className="shell">
          {/* Sidebar (TSK-015). Only the name + sign-out stream in; a sized placeholder holds their space. */}
          <Sidebar
            streak={
              <Suspense fallback={<div className="streak-placeholder" aria-hidden="true" />}>
                <SidebarStreak />
              </Suspense>
            }
            user={
              <Suspense fallback={<div className="user user-placeholder" aria-hidden="true" />}>
                <UserMenu />
              </Suspense>
            }
          />
          <main id="main" tabIndex={-1}>{children}</main>
        </div>
      </body>
    </html>
  );
}
