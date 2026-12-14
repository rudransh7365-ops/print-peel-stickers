import { createFileRoute } from "@tanstack/react-router";
import { enquiryMessage, openWhatsApp } from "@/lib/whatsapp";
import { QualityStrip } from "@/components/QualityStrip";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — PRINT&PEEL" },
      {
        name: "description",
        content:
          "PRINT&PEEL makes premium laminated stickers, self-adhesive posters and custom prints. Print it. Peel it. Make it yours.",
      },
      { property: "og:title", content: "About — PRINT&PEEL" },
      {
        property: "og:description",
        content: "Premium laminated stickers, self-adhesive posters and custom prints.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-5 py-14">
        <p className="mb-2 font-mono text-[10px] font-extrabold tracking-widest uppercase text-accent">
          Who we are
        </p>
        <h1 className="mb-8 text-6xl sm:text-8xl">
          PRINT IT.
          <br />
          PEEL IT.
          <br />
          <span className="bg-neon-blue px-2">MAKE IT YOURS.</span>
        </h1>
        <p className="max-w-xl text-base font-bold">
          PRINT&amp;PEEL is a small sticker and self-adhesive poster studio. We print designs on
          premium laminated vinyl and thick matte paper, so the stuff you use every day — laptop,
          bottle, notebook, wall — actually looks like yours.
        </p>
        <p className="mt-4 max-w-xl text-sm font-medium text-muted-foreground">
          Got your own artwork? Upload it in the Custom section and we&apos;ll print it. Every order
          is confirmed personally before it goes to print.
        </p>
        <p className="mt-8 border-l-4 border-accent pl-4 text-sm font-bold">
          Founded by Rudransh Gupta
          <span className="mt-1 block text-xs font-medium text-muted-foreground">
            Questions? Reach us at{" "}
            <a
              href="mailto:printandpeel521@gmail.com"
              className="underline hover:text-accent"
            >
              printandpeel521@gmail.com
            </a>
          </span>
        </p>
        <button
          type="button"
          onClick={() => openWhatsApp(enquiryMessage())}
          className="mt-8 border-4 border-ink bg-neon-green px-6 py-4 font-mono text-[11px] font-extrabold tracking-widest uppercase hard-shadow press"
        >
          Enquire on WhatsApp
        </button>
      </section>
      <QualityStrip />
    </div>
  );
}
