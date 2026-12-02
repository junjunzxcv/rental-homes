import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { properties } from "@/data/properties";
import { T } from "@/i18n/T";

const bg = (() => {
  const p = properties.find((x) => x.slug === "pine-ridge-cabin-baguio") ?? properties[0];
  return p.images[0];
})();

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
    <div className="relative isolate flex min-h-[80vh] items-center justify-center overflow-hidden bg-night px-5 py-28 text-pearl">
      <Image src={bg.src} alt="" fill sizes="100vw" className="-z-10 animate-kenburns object-cover opacity-35" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(12,21,20,0.55),rgba(12,21,20,0.95)_75%)]" />
      <div className="max-w-xl animate-fade-up text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-gold-light">
          <T k="pages.notFound.eyebrow" />
        </p>
        <p aria-hidden="true" className="text-gold-gradient mt-4 font-display text-[7rem] font-light italic leading-none sm:text-[10rem]">
          404
        </p>
        <span aria-hidden="true" className="mx-auto mt-2 block h-px w-16 bg-gold" />
        <h1 className="mt-8 font-display text-4xl font-light leading-tight sm:text-5xl">
          <T k="pages.notFound.title" />
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pearl/75">
          <T k="pages.notFound.body" />
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex justify-center rounded-full bg-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-night transition-colors duration-300 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
          >
            <T k="pages.notFound.home" />
          </Link>
          <Link
            href="/properties"
            className="inline-flex justify-center rounded-full border border-pearl/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-pearl transition-colors duration-300 hover:border-gold-light hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
          >
            <T k="pages.notFound.browse" />
          </Link>
        </div>
      </div>
    </div>
      </main>
      <Footer />
    </>
  );
}
