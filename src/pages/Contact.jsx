import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, HelpCircle, Mail, MessageCircle, Package, Send } from "lucide-react";

import { postRequest } from "../Helpers/index";
import { errMsg, fetchProfile, isLoggedIn } from "../api/shop";
import { SUPPORT_EMAIL } from "../data/site";

const TOPICS = [
  { value: "general", label: "General question" },
  { value: "order", label: "My order" },
  { value: "product", label: "Products" },
  { value: "feedback", label: "Feedback" },
  { value: "partnership", label: "Business / partnership" },
  { value: "other", label: "Something else" },
];

const EMPTY = { name: "", email: "", phone: "", topic: "general", orderNumber: "", subject: "", message: "", website: "" };

function Field({ label, error, optional, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-700">
        {label} {optional && <span className="font-normal text-slate-400">(optional)</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  );
}

const inputCls = (err) =>
  `w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:bg-white ${
    err ? "border-rose-400" : "border-slate-200 focus:border-emerald-500"
  }`;

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => ({
    ...EMPTY,
    topic: TOPICS.some((t) => t.value === params.get("topic")) ? params.get("topic") : "general",
    orderNumber: params.get("order") || "",
  }));
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Contact Us | PadKingoo";
    // Prefill for logged-in customers
    if (isLoggedIn()) {
      fetchProfile()
        .then((u) =>
          setForm((f) => ({
            ...f,
            name: f.name || u?.name || "",
            email: f.email || u?.email || "",
            phone: f.phone || u?.phone || "",
          }))
        )
        .catch(() => {});
    }
  }, []);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Please enter a valid email";
    if (form.phone && !/^[0-9+\-\s]{7,20}$/.test(form.phone.trim())) e.phone = "Please enter a valid phone number";
    if (form.message.trim().length < 10) e.message = "Please write at least 10 characters";
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSending(true);
    setError("");
    try {
      await postRequest({ url: "contact", cred: form });
      setSent(true);
    } catch (err) {
      setErrors(err?.response?.data?.errors || {});
      setError(errMsg(err, "Couldn't send your message. Please try again or email us."));
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#F4FAF2] via-white to-[#F9FCF8] py-12 sm:py-16">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-800">
            <MessageCircle size={14} />
            Customer Support
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#183D25] sm:text-4xl">Contact Us</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#38543D] sm:text-base">
            Questions about our products, an order, or just want to share feedback? We'd love to hear from you.
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* FORM */}
          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 size={56} className="text-emerald-600" />
                <h2 className="mt-4 text-2xl font-extrabold text-[#183D25]">Message sent!</h2>
                <p className="mt-2 max-w-md text-sm text-[#38543D]">
                  Thank you, {form.name.split(" ")[0]}. We've received your message and will reply to{" "}
                  <strong>{form.email}</strong> as soon as possible.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm((f) => ({ ...f, subject: "", message: "", orderNumber: "" }));
                    }}
                    className="rounded-full border-2 border-[#1F6B2B] px-5 py-2.5 text-sm font-bold text-[#1F6B2B] hover:bg-green-50"
                  >
                    Send another message
                  </button>
                  <Link to="/" className="rounded-full bg-[#1F6B2B] px-5 py-2.5 text-sm font-bold text-white">
                    <span className="text-white">Back to home</span>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Your name" error={errors.name}>
                    <input value={form.name} onChange={set("name")} autoComplete="name" className={inputCls(errors.name)} />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      autoComplete="email"
                      className={inputCls(errors.email)}
                    />
                  </Field>
                  <Field label="Phone" optional error={errors.phone}>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      autoComplete="tel"
                      className={inputCls(errors.phone)}
                    />
                  </Field>
                  <Field label="Topic">
                    <select value={form.topic} onChange={set("topic")} className={inputCls(false)}>
                      {TOPICS.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  {form.topic === "order" && (
                    <Field label="Order number" optional>
                      <input
                        value={form.orderNumber}
                        onChange={set("orderNumber")}
                        placeholder="e.g. PK2612011234"
                        className={inputCls(false)}
                      />
                    </Field>
                  )}
                  <Field label="Subject" optional>
                    <input value={form.subject} onChange={set("subject")} maxLength={150} className={inputCls(false)} />
                  </Field>
                </div>
                <Field label="Message" error={errors.message}>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={set("message")}
                    maxLength={3000}
                    placeholder="How can we help?"
                    className={inputCls(errors.message)}
                  />
                  <span className="mt-1 block text-right text-[11px] text-slate-400">{form.message.length}/3000</span>
                </Field>

                {/* Honeypot — hidden from people, bots fill it in */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={set("website")}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />

                {error && <p className="rounded-lg bg-rose-50 p-3 text-xs font-semibold text-rose-700">{error}</p>}

                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 font-bold text-white shadow-md transition hover:from-emerald-700 hover:to-teal-700 disabled:opacity-60 sm:w-auto"
                >
                  <Send size={16} />
                  {sending ? "Sending…" : "Send message"}
                </button>
                <p className="text-xs text-slate-500">
                  By sending this message you agree to our <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.
                </p>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-[#1F6B2B]">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Email us</p>
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-[#183D25] hover:underline">
                    {SUPPORT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
            <Link
              to="/orders"
              className="flex items-center gap-3 rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:border-green-300"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-[#1F6B2B]">
                <Package size={18} />
              </span>
              <div>
                <p className="font-bold text-[#183D25]">Track or cancel an order</p>
                <p className="text-xs text-slate-500">See live status in My Orders</p>
              </div>
            </Link>
            <Link
              to="/faq"
              className="flex items-center gap-3 rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:border-green-300"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-[#1F6B2B]">
                <HelpCircle size={18} />
              </span>
              <div>
                <p className="font-bold text-[#183D25]">Read the FAQs</p>
                <p className="text-xs text-slate-500">Quick answers to common questions</p>
              </div>
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
