import siteConfig from "@/config/site";

const QuoteSection = () => {
  return (
    <section className="w-full max-w-2xl mx-auto py-6 select-none">
      <div className="relative border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-100/40 dark:bg-neutral-900/40 bg-clip-padding px-5 sm:px-8 py-7 sm:py-9 text-center">
        {/* Corner brackets aligned flush on the dashed border */}
        <span
          aria-hidden="true"
          style={{ top: -1, left: -1 }}
          className="pointer-events-none absolute h-2.5 w-2.5 border-t border-l border-neutral-500 dark:border-neutral-400"
        />
        <span
          aria-hidden="true"
          style={{ top: -1, right: -1 }}
          className="pointer-events-none absolute h-2.5 w-2.5 border-t border-r border-neutral-500 dark:border-neutral-400"
        />
        <span
          aria-hidden="true"
          style={{ bottom: -1, left: -1 }}
          className="pointer-events-none absolute h-2.5 w-2.5 border-b border-l border-neutral-500 dark:border-neutral-400"
        />
        <span
          aria-hidden="true"
          style={{ bottom: -1, right: -1 }}
          className="pointer-events-none absolute h-2.5 w-2.5 border-b border-r border-neutral-500 dark:border-neutral-400"
        />

        {/* Faint dot-matrix texture clipped inside border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(#737373_1px,transparent_1px)] [background-size:16px_16px] opacity-15"
        />

        {/* File label */}
        <span className="relative z-10 inline-block mb-3 font-mono text-[10.5px] tracking-wider text-neutral-400 dark:text-neutral-500">
          quote.txt
        </span>

        <blockquote className="relative z-10 space-y-2.5">
          <p className="font-sans italic text-[16.5px] sm:text-[19px] font-normal tracking-tight text-neutral-800 dark:text-neutral-200 leading-relaxed">
            &ldquo;{siteConfig.quote.text}&rdquo;
          </p>
          <footer className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 tracking-wide">
            — {siteConfig.quote.author}
          </footer>
        </blockquote>
      </div>
    </section>
  );
};

export default QuoteSection;
