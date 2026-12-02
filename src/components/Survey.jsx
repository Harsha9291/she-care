import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Leaf, ArrowLeft, ArrowRight, Check, Send, Loader2, Heart, Sparkles } from "lucide-react";
import { noTokenGetRequest, noTokenPostRequest } from "../Helpers/index";
import { DEFAULT_SURVEY_QUESTIONS } from "../data/surveyQuestions";

const inputClass =
  "w-full rounded-2xl border-2 border-green-100 bg-white px-5 py-3.5 text-sm text-green-950 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:ring-4 focus:ring-green-100";

const optionClass =
  "flex w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition-all duration-200";

// The contact step is always last and isn't managed from the admin
const CONTACT_STEP = {
  key: "__contact",
  type: "contact",
  title: "Let's Stay Connected!",
  subtitle: "Share your details so we can stay in touch.",
  section: "Almost Done",
};

const EMPTY_CONTACT = { name: "", email: "", phone: "" };

const emptyAnswers = (questions) =>
  Object.fromEntries(questions.map((q) => [q.key, { value: q.type === "multi" ? [] : "", other: "" }]));

export default function Survey() {
  const [questions, setQuestions] = useState(DEFAULT_SURVEY_QUESTIONS);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() => emptyAnswers(DEFAULT_SURVEY_QUESTIONS));
  const [contact, setContact] = useState(EMPTY_CONTACT);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Live questions from the admin; fall back to the built-in set if the API is unavailable
  useEffect(() => {
    let alive = true;
    noTokenGetRequest("survey/questions")
      .then((res) => {
        const list = res?.data?.data;
        if (alive && Array.isArray(list) && list.length) {
          setQuestions(list);
          setAnswers(emptyAnswers(list));
        }
      })
      .catch(() => {})
      .finally(() => alive && setLoadingQuestions(false));
    return () => {
      alive = false;
    };
  }, []);

  const steps = useMemo(() => [...questions, CONTACT_STEP], [questions]);
  const question = steps[Math.min(step, steps.length - 1)];
  const progress = ((step + 1) / steps.length) * 100;
  const isLast = step === steps.length - 1;
  const current = answers[question.key] || { value: question.type === "multi" ? [] : "", other: "" };
  const otherLabel = question.otherLabel || "Other";

  const setAnswer = (key, patch) => {
    setError("");
    setAnswers((prev) => ({ ...prev, [key]: { ...(prev[key] || {}), ...patch } }));
  };

  const toggleMulti = (label) => {
    const list = current.value || [];
    setAnswer(question.key, { value: list.includes(label) ? list.filter((v) => v !== label) : [...list, label] });
  };

  const pickedOther =
    question.allowOther &&
    ((question.type === "multi" && (current.value || []).includes(otherLabel)) ||
      (question.type === "single" && current.value === otherLabel));

  const isValid = () => {
    if (question.type === "contact") {
      return contact.name.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim());
    }
    const { value, other } = current;
    if (pickedOther && !String(other || "").trim()) return false;

    if (question.type === "multi") return !question.required || (value || []).length > 0;
    if (question.type === "number") {
      if (value === "" || value == null) return !question.required;
      const n = Number(value);
      if (!Number.isFinite(n)) return false;
      if (question.min != null && n < question.min) return false;
      if (question.max != null && n > question.max) return false;
      return true;
    }
    return !question.required || String(value || "").trim().length > 0;
  };

  const handleNext = async () => {
    if (!isValid() || loading) return;
    if (!isLast) {
      setError("");
      setStep((s) => s + 1);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const payload = {
        answers: questions.map((q) => ({
          key: q.key,
          value: answers[q.key]?.value ?? (q.type === "multi" ? [] : ""),
          other: answers[q.key]?.other || "",
        })),
        name: contact.name.trim(),
        email: contact.email.trim(),
        phone: contact.phone,
      };
      const response = await noTokenPostRequest({ url: "survey/submit", cred: payload });
      if (response.status === 200 || response.status === 201) setSubmitted(true);
      else throw new Error(response.data?.message || "Failed to submit survey");
    } catch (err) {
      console.error("Survey submission error:", err);
      setError(err?.response?.data?.message || err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step > 0 && !loading) {
      setError("");
      setStep((s) => s - 1);
    }
  };

  const resetSurvey = () => {
    setStep(0);
    setSubmitted(false);
    setLoading(false);
    setError("");
    setAnswers(emptyAnswers(questions));
    setContact(EMPTY_CONTACT);
  };

  // Option cards for multi / single questions (+ the optional "Other" card)
  const renderOptions = () => {
    const options = [...(question.options || [])];
    if (question.allowOther) options.push({ label: otherLabel });
    const hasDetails = options.some((o) => o.icon || o.description);

    return (
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const active =
            question.type === "multi" ? (current.value || []).includes(option.label) : current.value === option.label;
          return (
            <motion.button
              key={option.label}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                question.type === "multi"
                  ? toggleMulti(option.label)
                  : setAnswer(question.key, { value: active ? "" : option.label })
              }
              aria-pressed={active}
              className={`${optionClass} ${
                active
                  ? "border-green-600 bg-green-50 text-green-900 shadow-sm shadow-green-100"
                  : "border-green-100 bg-white text-gray-700 hover:border-green-300 hover:bg-green-50/50"
              }`}
            >
              {hasDetails ? (
                <div className="flex items-center gap-3">
                  {option.icon && (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-2xl">
                      {option.icon}
                    </span>
                  )}
                  <div className="text-left">
                    <p className="font-bold">{option.label}</p>
                    {option.description && (
                      <p className="mt-1 text-xs font-normal text-gray-500">{option.description}</p>
                    )}
                  </div>
                </div>
              ) : (
                <span>{option.label}</span>
              )}
              {active && (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="survey"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5FAF0] via-white to-[#EEF7E6] px-4 py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-green-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-lime-200/40 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[780px]">
        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-widest text-green-700 shadow-sm backdrop-blur">
            <Leaf size={15} />
            YOUR VOICE MATTERS
          </div>
          <h2 className="text-3xl font-extrabold text-green-950 sm:text-5xl">
            Help Us Make Period Care
            <span className="mt-1 block bg-gradient-to-r from-green-700 to-lime-500 bg-clip-text text-transparent">
              Better for Everyone.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-green-900/60">
            Your feedback helps us understand your needs and create better products for everyday comfort.
          </p>
        </div>

        {/* Survey Card */}
        <div className="rounded-[2rem] border border-green-100 bg-white/90 p-5 shadow-[0_20px_60px_-15px_rgba(22,101,52,0.25)] backdrop-blur sm:p-10">
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-700 text-white shadow-lg shadow-green-200">
                <Check size={38} />
              </div>
              <h3 className="mt-6 text-3xl font-extrabold text-green-950">Thank You!</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-green-800/60">
                Your feedback means a lot to PadKINGO. We will use your feedback to build better period care products
                for everyone.
              </p>
              <button
                onClick={resetSurvey}
                className="mt-8 rounded-full bg-green-800 px-8 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-green-700"
              >
                Start Again
              </button>
            </motion.div>
          ) : loadingQuestions ? (
            <div className="flex flex-col items-center justify-center py-20 text-green-800">
              <Loader2 size={28} className="animate-spin" />
              <p className="mt-3 text-sm font-semibold">Loading questions…</p>
            </div>
          ) : (
            <div>
              {/* Progress */}
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">
                  QUESTION {step + 1} / {steps.length}
                </span>
                <span className="text-xs font-semibold text-green-700">{Math.round(progress)}% Completed</span>
              </div>
              <div className="mb-9 h-2 overflow-hidden rounded-full bg-green-100">
                <motion.div
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full rounded-full bg-gradient-to-r from-green-600 to-lime-400"
                />
              </div>

              {/* Question */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={question.key}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {question.section && (
                    <div className="mb-2 flex items-center gap-2">
                      <Sparkles size={17} className="text-green-600" />
                      <span className="text-xs font-bold uppercase tracking-wider text-green-700">{question.section}</span>
                    </div>
                  )}
                  <h3 className="text-2xl font-extrabold leading-snug text-green-950 sm:text-3xl">
                    {question.title}
                    {question.type !== "contact" && !question.required && (
                      <span className="ml-2 align-middle text-sm font-semibold text-gray-400">(optional)</span>
                    )}
                  </h3>
                  {question.subtitle && <p className="mt-2 text-sm leading-6 text-gray-500">{question.subtitle}</p>}

                  {/* NUMBER */}
                  {question.type === "number" && (
                    <div className="mt-8">
                      <input
                        type="number"
                        min={question.min ?? undefined}
                        max={question.max ?? undefined}
                        placeholder={question.placeholder || "Enter a number"}
                        value={current.value}
                        onChange={(e) => e.target.value.length <= 6 && setAnswer(question.key, { value: e.target.value })}
                        className={`${inputClass} text-center text-2xl font-bold`}
                      />
                      {(question.min != null || question.max != null) && (
                        <p className="mt-2 text-center text-xs text-gray-400">
                          {question.min != null && question.max != null
                            ? `Between ${question.min} and ${question.max}`
                            : question.min != null
                              ? `At least ${question.min}`
                              : `Up to ${question.max}`}
                        </p>
                      )}
                    </div>
                  )}

                  {/* TEXT */}
                  {question.type === "text" && (
                    <input
                      type="text"
                      maxLength={300}
                      placeholder={question.placeholder || "Type your answer…"}
                      value={current.value}
                      onChange={(e) => setAnswer(question.key, { value: e.target.value })}
                      className={`${inputClass} mt-8`}
                    />
                  )}

                  {/* TEXTAREA */}
                  {question.type === "textarea" && (
                    <div className="mt-8">
                      <textarea
                        rows={5}
                        maxLength={2000}
                        placeholder={question.placeholder || "Type your answer…"}
                        value={current.value}
                        onChange={(e) => setAnswer(question.key, { value: e.target.value })}
                        className={`${inputClass} resize-none`}
                      />
                      <p className="mt-2 text-right text-xs text-gray-400">{String(current.value || "").length}/2000</p>
                    </div>
                  )}

                  {/* MULTI / SINGLE */}
                  {(question.type === "multi" || question.type === "single") && (
                    <>
                      {question.type === "multi" && (
                        <p className="mt-4 text-xs font-semibold text-green-700/70">You can select more than one.</p>
                      )}
                      {renderOptions()}
                      {pickedOther && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                          <label className="mb-2 block text-sm font-bold text-green-900">Please specify</label>
                          <textarea
                            rows={3}
                            maxLength={500}
                            value={current.other}
                            onChange={(e) => setAnswer(question.key, { other: e.target.value })}
                            placeholder={question.otherPlaceholder || "Please specify..."}
                            className={`${inputClass} resize-none`}
                          />
                          <p className="mt-2 text-right text-xs text-gray-400">{(current.other || "").length}/500</p>
                        </motion.div>
                      )}
                    </>
                  )}

                  {/* CONTACT */}
                  {question.type === "contact" && (
                    <div className="mt-8 space-y-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={contact.name}
                        onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                        className={inputClass}
                      />
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Phone Number (Optional)"
                        value={contact.phone}
                        onChange={(e) =>
                          setContact((c) => ({ ...c, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }))
                        }
                        className={inputClass}
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={contact.email}
                        onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                        className={inputClass}
                      />
                      <p className="text-xs text-gray-400">Your email is required. Phone number is optional.</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {error && (
                <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
              )}

              {/* Navigation */}
              <div className="mt-10 flex items-center justify-between gap-3 border-t border-green-100 pt-6">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 0 || loading}
                  className="flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-50 disabled:opacity-30"
                >
                  <ArrowLeft size={17} />
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!isValid() || loading}
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-700 to-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-200 transition hover:from-green-800 hover:to-green-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:px-8"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      {isLast ? "Submit Feedback" : "Continue"}
                      {isLast ? <Send size={16} /> : <ArrowRight size={16} />}
                    </>
                  )}
                </button>
              </div>

              <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-green-800/50">
                <Heart size={13} />
                Thank you for helping us make period care better.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
