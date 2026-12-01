import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { LEGAL_LAST_UPDATED } from "../data/site";

/**
 * Shared layout for Privacy Policy / Terms pages.
 * sections: [{ id, title, content: JSX }]
 */
export default function LegalPage({ eyebrow, title, intro, sections, docTitle }) {
  useEffect(() => {
    document.title = `${docTitle || title} | PadKingoo`;
  }, [docTitle, title]);

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#F4FAF2] via-white to-[#F9FCF8] py-12 sm:py-16">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-800">
            <FileText size={14} />
            {eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#183D25] sm:text-4xl">{title}</h1>
          <p className="mt-2 text-xs font-semibold text-green-800/70">Last updated: {LEGAL_LAST_UPDATED}</p>
          {intro && <p className="mt-4 text-sm leading-relaxed text-[#38543D] sm:text-base">{intro}</p>}
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Table of contents */}
          <nav className="h-fit rounded-2xl border border-green-100 bg-white p-4 shadow-sm lg:sticky lg:top-24">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-green-800/70">On this page</p>
            <ol className="space-y-1">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="block rounded-lg px-2 py-1.5 text-[13px] font-medium text-[#38543D] transition hover:bg-green-50 hover:text-[#1F6B2B]"
                  >
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Content */}
          <div className="legal-content space-y-8 rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-9">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="text-lg font-extrabold text-[#183D25] sm:text-xl">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-[#29442E] sm:text-[15px]">{s.content}</div>
              </section>
            ))}
            <p className="border-t border-green-100 pt-6 text-sm text-[#38543D]">
              Questions? Visit our{" "}
              <Link to="/contact" className="font-bold text-[#1F6B2B] underline">
                Contact page
              </Link>{" "}
              or read the{" "}
              <Link to="/faq" className="font-bold text-[#1F6B2B] underline">
                FAQs
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
