import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCircle, Mail, Minus, Plus, Search, X } from "lucide-react";
import Seo from "../components/Seo";

const FAQS = [
  {
    category: "Products & Launch",
    items: [
      {
        q: "When will PadKingoo products be available to buy?",
        a: (
          <>
            Our full range is in its final stage of preparation. Every product is currently marked{" "}
            <strong>Coming Soon</strong> and ordering opens at launch. Keep an eye on our{" "}
            <Link to="/products">Products page</Link> for updates.
          </>
        ),
      },
      {
        q: "Which products will PadKingoo offer?",
        a: (
          <>
            Sanitary pads (Regular, XL, Overnight and Heavy Flow), menstrual cups, panty liners, period underwear and
            tampons. You can preview the whole range on the <Link to="/products">Products page</Link>.
          </>
        ),
      },
      {
        q: "What are PadKingoo flavours?",
        a: (
          <>
            Our herbal-inspired variants — <strong>Neem Care, Lavender Fresh, Rose Soft, Aloe Vera Soothing and Mint
            Cool</strong> — each designed around a different fresh feeling. Explore them on the{" "}
            <Link to="/flavours">Flavours page</Link>.
          </>
        ),
      },
      {
        q: "Are herbal pads suitable for sensitive skin?",
        a: (
          <>
            PadKingoo products are designed to feel gentle and comfortable. As with any new product, if you have
            sensitive or allergy-prone skin, try it first on a light day. If you notice irritation, stop using it and
            consult a doctor.
          </>
        ),
      },
    ],
  },
  {
    category: "Orders & Delivery",
    items: [
      {
        q: "How do I place an order?",
        a: (
          <>
            Add products to your cart, log in with your email (we send you a one-time code — no password needed), enter
            your delivery address and place the order. You'll get an order number straight away.
          </>
        ),
      },
      {
        q: "Which payment methods do you accept?",
        a: <>We currently accept <strong>Cash on Delivery</strong>. Pay in cash or UPI when your order arrives.</>,
      },
      {
        q: "Can I cancel my order?",
        a: (
          <>
            Yes. Open <Link to="/orders">My Orders</Link> and cancel while the order is in the{" "}
            <strong>Order Placed</strong> or <strong>Confirmed</strong> stage. Once it is processing or shipped,{" "}
            <Link to="/contact?topic=order">contact us</Link> and we'll do our best to help.
          </>
        ),
      },
      {
        q: "How can I track my order?",
        a: (
          <>
            Go to <Link to="/orders">My Orders</Link> and open your order to see its live status. Once it ships, the
            courier tracking ID appears there too.
          </>
        ),
      },
      {
        q: "Are there delivery charges?",
        a: <>Any delivery charge is shown clearly in your cart before you check out — no surprises at the door.</>,
      },
      {
        q: "Can I return a product?",
        a: (
          <>
            For hygiene reasons, opened period care products can't be returned. If you receive a damaged, defective or
            wrong item, <Link to="/contact?topic=order">contact us</Link> with your order number and photos and we'll
            replace or refund it. See our <Link to="/terms">Terms &amp; Conditions</Link>.
          </>
        ),
      },
    ],
  },
  {
    category: "Account",
    items: [
      {
        q: "Do I need a password?",
        a: <>No. You log in with a one-time code sent to your email, so there's no password to remember.</>,
      },
      {
        q: "How do I update my name or phone number?",
        a: (
          <>
            Open your <Link to="/profile">Profile</Link> and tap <strong>Edit</strong>. Your delivery address is saved
            automatically from your last order and can be changed at checkout.
          </>
        ),
      },
      {
        q: "How is my personal information used?",
        a: (
          <>
            Only to run your account, deliver orders and support you — we never sell it. Read the full{" "}
            <Link to="/privacy-policy">Privacy Policy</Link>.
          </>
        ),
      },
    ],
  },
  {
    category: "Period Care",
    items: [
      {
        q: "How often should I change my pad?",
        a: (
          <>
            Every 4–6 hours, and more often on heavy days or if the pad feels damp. Read our guide:{" "}
            <Link to="/blogs/how-often-to-change-your-pad">How Often Should You Change Your Pad?</Link>
          </>
        ),
      },
      {
        q: "Can I wear a pad overnight?",
        a: (
          <>
            Yes — an overnight pad is longer and wider at the back for up to 8 hours of sleep. Put on a fresh one right
            before bed and change it when you wake up.
          </>
        ),
      },
      {
        q: "Which product is right for me?",
        a: (
          <>
            It depends on your flow and routine, and many people use two. Compare pads, cups, tampons and period
            underwear in{" "}
            <Link to="/blogs/pads-vs-cups-vs-period-underwear">this side-by-side guide</Link>.
          </>
        ),
      },
      {
        q: "When should I see a doctor about my period?",
        a: (
          <>
            If you have pain that stops your daily routine, bleeding that soaks a pad every hour for several hours,
            periods lasting more than 7 days, or a sudden change from your usual cycle. These are common and treatable —
            you don't have to just live with them.
          </>
        ),
      },
    ],
  },
];

// Plain-text version of an answer for searching
const textOf = (node) => {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  return textOf(node.props?.children);
};

// FAQPage structured data (lets Google show questions in search results)
const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: textOf(item.a).replace(/\s+/g, " ").trim() },
    }))
  ),
};

export default function Faqs() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState("Products & Launch-0");

  const groups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((g) => category === "All" || g.category === category)
      .map((g) => ({
        ...g,
        items: g.items
          .map((item, idx) => ({ ...item, key: `${g.category}-${idx}` }))
          .filter((item) => !q || item.q.toLowerCase().includes(q) || textOf(item.a).toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length);
  }, [category, search]);

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#F4FAF2] via-white to-[#F9FCF8] py-12 sm:py-16">
      <Seo title="FAQs – Products, Orders, Delivery & Period Care" description="Answers to common questions about PadKingoo herbal period care products, ordering, cash on delivery, cancellations, your account and period care." jsonLd={FAQ_LD} />
      <div className="mx-auto max-w-[900px] px-4 sm:px-6">
        <header className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-800">
            <HelpCircle size={14} />
            Help Centre
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#183D25] sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#38543D] sm:text-base">
            Quick answers about our products, orders, your account and period care.
          </p>
        </header>

        {/* Search + categories */}
        <div className="mt-8 space-y-3 rounded-2xl border border-green-100 bg-white p-4 shadow-sm">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-green-700" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions…"
              className="w-full rounded-full border border-green-200 bg-green-50/50 py-2.5 pl-10 pr-9 text-sm text-[#183D25] outline-none focus:border-green-600 focus:bg-white"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-green-700"
              >
                <X size={15} />
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...FAQS.map((g) => g.category)].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  category === c ? "bg-[#1F6B2B] text-white" : "bg-green-50 text-[#183D25] hover:bg-green-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Questions */}
        <div className="mt-8 space-y-8">
          {groups.length === 0 && (
            <p className="rounded-2xl bg-white p-10 text-center text-sm text-[#38543D]">
              No questions match "{search}". Try another word, or ask us directly below.
            </p>
          )}
          {groups.map((g) => (
            <div key={g.category}>
              <h2 className="mb-3 text-lg font-extrabold text-[#183D25]">{g.category}</h2>
              <div className="space-y-3">
                {g.items.map((item) => {
                  const isOpen = open === item.key || !!search.trim();
                  return (
                    <div
                      key={item.key}
                      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
                        isOpen ? "border-green-300" : "border-green-100"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpen(open === item.key ? null : item.key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-bold text-[#183D25]"
                      >
                        {item.q}
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${
                            isOpen ? "bg-[#1F6B2B] text-white" : "bg-green-50 text-[#1F6B2B]"
                          }`}
                        >
                          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="faq-answer px-5 pb-5 text-sm leading-7 text-[#38543D]">{item.a}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still need help */}
        <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl bg-[#103B23] px-6 py-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="text-xl font-extrabold">Still have a question?</h3>
            <p className="mt-1 text-sm text-green-100/75">Our team is happy to help — send us a message.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B8E98A] px-5 py-3 text-sm font-bold text-[#173D25] transition hover:bg-white"
          >
            <Mail size={16} />
            <span className="text-[#173D25]">Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
