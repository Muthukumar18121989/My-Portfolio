import type { Metadata } from "next";
import { MotionConfig } from "motion/react";
import { NavBar } from "@/components/patterns/nav-bar";
import { Footer } from "@/components/patterns/footer";
import { fontDisplay, fontBody, fontMono } from "@/lib/fonts";
import { getProfile } from "@/lib/data";
import "../globals.css";

export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muthukumar D — UX UI Designer / Product Designer",
    template: "%s — Muthukumar D",
  },
  description:
    "Senior UX Designer with 10+ years designing enterprise AI platforms, financial infrastructure, and consulting tools. Portfolio of case studies, process, and impact.",
  openGraph: {
    title: "Muthukumar D — UX UI Designer / Product Designer",
    description:
      "Senior UX Designer with 10+ years designing enterprise AI platforms, financial infrastructure, and consulting tools.",
    url: siteUrl,
    siteName: "Muthukumar D",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muthukumar D — UX UI Designer / Product Designer",
    description:
      "Senior UX Designer with 10+ years designing enterprise AI platforms, financial infrastructure, and consulting tools.",
  },
};

// Runs before paint via a blocking inline script so the correct theme applies
// immediately — without this, the page would flash the wrong theme on load
// while the client component in ThemeToggle hydrates. Every new
// visit opens in "dark", whatever the visitor's OS preference is. A choice
// made via ThemeToggle is kept in sessionStorage, so it lasts for that tab's
// visit only and never changes how the next visit opens.
const themeInitScript = `
(function () {
  try {
    var stored = window.sessionStorage.getItem("design-os-theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getProfile();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg font-body" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
        >
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <NavBar />
          <main id="main-content" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer linkedinUrl={profile.linkedinUrl} />
        </MotionConfig>
      </body>
    </html>
  );
}
