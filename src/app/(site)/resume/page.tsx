import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/section-reveal";
import { WordReveal } from "@/components/motion/text-reveal";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download or preview Muthukumar D's resume.",
};

export default async function ResumePage() {
  const { resumeUrl } = await getSiteSettings();
  const RESUME_PATH = resumeUrl || "/Muthukumar-D-Resume.pdf";

  return (
    <div className="grid-line-t flex flex-col gap-8 px-6 py-20 md:px-16 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <h1 className="text-display-xl text-fg">
            <WordReveal text="Resume" />
          </h1>
          <Reveal variant="up" delay={0.15}>
            <p className="max-w-xl text-base leading-relaxed text-fg-muted">
              10+ years of UX design experience across enterprise AI, financial infrastructure, and
              global consulting.{" "}
              <span className="md:hidden">Open it here, or download the PDF.</span>
              <span className="hidden md:inline">Preview below, or download the PDF.</span>
            </p>
          </Reveal>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={RESUME_PATH} download="Muthukumar-D-Resume.pdf">
              Download PDF <Download className="size-4" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="secondary" size="lg" className="md:hidden">
            <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
              View Resume <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      {/* Phone browsers can't show a PDF inside a page (Android shows nothing,
          iOS only the first page), so the preview is for wider screens. */}
      <div className="hidden overflow-hidden border border-border bg-bg-surface md:block">
        <object
          data={RESUME_PATH}
          type="application/pdf"
          className="h-[80vh] w-full"
          aria-label="Muthukumar D's resume preview"
        >
          <p className="flex h-40 items-center justify-center p-6 text-center text-sm text-fg-muted">
            Your browser can&apos;t preview PDFs inline.{" "}
            <a href={RESUME_PATH} className="text-accent hover:underline">
              Download the resume
            </a>{" "}
            instead.
          </p>
        </object>
      </div>
    </div>
  );
}
