
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Leaf,
  ArrowLeft,
  ArrowRight,
  Check,
  Send,
  Loader2,
  Heart,
  Sparkles,
} from "lucide-react";
import { noTokenPostRequest } from "../Helpers/index";

// Product options
const products = [
  {
    id: "Sanitary Pads",
    icon: "🌸",
    description: "Comfort and protection during periods",
  },
  {
    id: "Menstrual Cups",
    icon: "🌷",
    description: "Reusable period care solution",
  },
  {
    id: "Panty Liners",
    icon: "🌼",
    description: "Everyday freshness and protection",
  },
  {
    id: "Period Underwear",
    icon: "💗",
    description: "Comfortable period underwear",
  },
  {
    id: "Tampons",
    icon: "✨",
    description: "Convenient period protection",
  },
];

// Company options
const companies = ["Whisper", "Stayfree", "Sofy", "Others"];

// Existing company product issues
const productIssues = [
  "Leakage problems",
  "Rashes or itching",
  "Skin irritation",
  "Bad smell",
  "Discomfort while moving",
  "Poor absorption",
  "Not breathable",
  "Too thick or bulky",
  "Poor adhesive quality",
  "High price",
  "Poor product quality",
  "Uncomfortable material",
  "No major problem",
  "Other",
];

// PadKINGO improvements
const improvements = [
  "Better leak protection",
  "More comfortable and softer material",
  "Herbal / natural ingredients",
  "Skin-friendly material",
  "Better absorption",
  "Odour control",
  "More breathable design",
  "Affordable pricing",
  "Eco-friendly packaging",
  "Better product quality",
  "More product sizes",
  "Other",
];

const inputClass =
  "w-full rounded-2xl border-2 border-green-100 bg-white px-5 py-3.5 text-sm text-green-950 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:ring-4 focus:ring-green-100";

const optionClass =
  "flex w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition-all duration-200";

export default function Survey() {
  const [step, setStep] = useState(0);

  const [answers, setAnswers] = useState({
    age: "",
    product: [],
    company: [],
    otherCompany: "",
    companyIssues: [],
    otherIssue: "",
    improvements: [],
    otherImprovement: "",
    contact: {
      name: "",
      email: "",
      phone: "",
    },
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Survey questions
  const questions = useMemo(
    () => [
      {
        id: "age",
        title: "How old are you?",
        subtitle:
          "Your age helps us understand your period care needs.",
        type: "age",
        section: "Getting Started",
      },
      {
        id: "product",
        title: "Which period care products do you use?",
        subtitle:
          "Select all the products you currently use or are interested in.",
        type: "product",
        section: "Your Products",
      },
      {
        id: "company",
        title: "Which company's products do you use?",
        subtitle:
          "Select all the brands you have used.",
        type: "company",
        section: "Your Brands",
      },
      {
        id: "companyIssues",
        title: "What issues do you face with these products?",
        subtitle:
          "Select all the problems you have experienced with existing company products.",
        type: "issues",
        section: "Your Experience",
      },
      {
        id: "improvements",
        title: "What changes would you like in PadKINGO?",
        subtitle:
          "Select multiple improvements you would love to see in our products.",
        type: "improvements",
        section: "Your Suggestions",
      },
      {
        id: "contact",
        title: "Let's Stay Connected!",
        subtitle:
          "Share your details so we can stay in touch.",
        type: "contact",
        section: "Almost Done",
      },
    ],
    []
  );

  const question = questions[step];

  const progress =
    ((step + 1) / questions.length) * 100;

  // Update answer
  const updateAnswer = (key, value) => {
    setError("");

    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Multiple selection handler
  const toggleOption = (key, value) => {
    setError("");

    setAnswers((prev) => {
      const current = prev[key] || [];

      return {
        ...prev,
        [key]: current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      };
    });
  };

  // Validation
  const isValid = () => {
    switch (question.type) {
      case "age":
        return (
          answers.age !== "" &&
          Number(answers.age) >= 10 &&
          Number(answers.age) <= 100
        );

      case "product":
        return answers.product.length > 0;

      case "company":
        return (
          answers.company.length > 0 &&
          (!answers.company.includes("Others") ||
            answers.otherCompany.trim().length > 0)
        );

      case "issues":
        return (
          answers.companyIssues.length > 0 &&
          (!answers.companyIssues.includes("Other") ||
            answers.otherIssue.trim().length > 0)
        );

      case "improvements":
        return (
          answers.improvements.length > 0 &&
          (!answers.improvements.includes("Other") ||
            answers.otherImprovement.trim().length > 0)
        );

      case "contact":
        return (
          answers.contact.name.trim().length > 0 &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            answers.contact.email.trim()
          )
        );

      default:
        return false;
    }
  };

  // Next / Submit
  const handleNext = async () => {
    if (!isValid() || loading) return;

    if (step < questions.length - 1) {
      setError("");
      setStep((prev) => prev + 1);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        age: Number(answers.age),

        product: answers.product,
        productCategory: answers.product,

        company: answers.company,
        otherCompany: answers.otherCompany,

        companyIssues: answers.companyIssues,
        otherIssue: answers.otherIssue,

        improvements: answers.improvements,
        otherImprovement: answers.otherImprovement,

        name: answers.contact.name.trim(),
        email: answers.contact.email.trim(),
        phone: answers.contact.phone,
      };

      const response = await noTokenPostRequest({
        url: "survey/submit",
        cred: payload,
      });

      if (
        response.status === 200 ||
        response.status === 201
      ) {
        setSubmitted(true);
      } else {
        throw new Error(
          response.data?.message ||
            "Failed to submit survey"
        );
      }
    } catch (err) {
      console.error("Survey submission error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Back
  const handleBack = () => {
    if (step > 0 && !loading) {
      setError("");
      setStep((prev) => prev - 1);
    }
  };

  // Reset
  const resetSurvey = () => {
    setStep(0);
    setSubmitted(false);
    setLoading(false);
    setError("");

    setAnswers({
      age: "",
      product: [],
      company: [],
      otherCompany: "",
      companyIssues: [],
      otherIssue: "",
      improvements: [],
      otherImprovement: "",
      contact: {
        name: "",
        email: "",
        phone: "",
      },
    });
  };

  // Reusable multiple selection cards
  const renderOptions = (options, key) => (
    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const active = answers[key].includes(option);

        return (
          <motion.button
            key={option}
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => toggleOption(key, option)}
            aria-pressed={active}
            className={`${optionClass} ${
              active
                ? "border-green-600 bg-green-50 text-green-900 shadow-sm shadow-green-100"
                : "border-green-100 bg-white text-gray-700 hover:border-green-300 hover:bg-green-50/50"
            }`}
          >
            <span>{option}</span>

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

  return (
    <section
      id="survey"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5FAF0] via-white to-[#EEF7E6] px-4 py-16 sm:py-24"
    >
      {/* Background decoration */}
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
            Your feedback helps us understand your needs
            and create better products for everyday comfort.
          </p>
        </div>

        {/* Survey Card */}
        <div className="rounded-[2rem] border border-green-100 bg-white/90 p-5 shadow-[0_20px_60px_-15px_rgba(22,101,52,0.25)] backdrop-blur sm:p-10">

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10 text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-700 text-white shadow-lg shadow-green-200">
                <Check size={38} />
              </div>

              <h3 className="mt-6 text-3xl font-extrabold text-green-950">
                Thank You!
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-green-800/60">
                Your feedback means a lot to PadKINGO.
                We will use your feedback to build better
                period care products for everyone.
              </p>

              <button
                onClick={resetSurvey}
                className="mt-8 rounded-full bg-green-800 px-8 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-green-700"
              >
                Start Again
              </button>
            </motion.div>
          ) : (
            <div>

              {/* Progress */}
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">
                  QUESTION {step + 1} / {questions.length}
                </span>

                <span className="text-xs font-semibold text-green-700">
                  {Math.round(progress)}% Completed
                </span>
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
                  key={question.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Sparkles
                      size={17}
                      className="text-green-600"
                    />

                    <span className="text-xs font-bold uppercase tracking-wider text-green-700">
                      {question.section}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold leading-snug text-green-950 sm:text-3xl">
                    {question.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {question.subtitle}
                  </p>

                  {/* STEP 1: AGE */}
                  {question.type === "age" && (
                    <div className="mt-8">
                      <label className="mb-3 block text-sm font-bold text-green-900">
                        Enter your age
                      </label>

                      <input
                        type="number"
                        min="10"
                        max="100"
                        placeholder="Enter your age"
                        value={answers.age}
                        onChange={(e) => {
                          const value = e.target.value;

                          if (value.length <= 3) {
                            updateAnswer("age", value);
                          }
                        }}
                        className={`${inputClass} text-center text-2xl font-bold`}
                      />
                    </div>
                  )}

                  {/* STEP 2: PRODUCTS */}
                  {question.type === "product" && (
                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {products.map((product) => {
                        const active =
                          answers.product.includes(product.id);

                        return (
                          <motion.button
                            key={product.id}
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() =>
                              toggleOption("product", product.id)
                            }
                            aria-pressed={active}
                            className={`${optionClass} ${
                              active
                                ? "border-green-600 bg-green-50 text-green-900 shadow-sm shadow-green-100"
                                : "border-green-100 bg-white text-gray-700 hover:border-green-300 hover:bg-green-50/50"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-2xl">
                                {product.icon}
                              </span>

                              <div className="text-left">
                                <p className="font-bold">
                                  {product.id}
                                </p>

                                <p className="mt-1 text-xs font-normal text-gray-500">
                                  {product.description}
                                </p>
                              </div>
                            </div>

                            {active && (
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                                <Check size={14} strokeWidth={3} />
                              </span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  )}

                  {/* STEP 3: COMPANY */}
                  {question.type === "company" && (
                    <>
                      {renderOptions(companies, "company")}

                      {answers.company.includes("Others") && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6"
                        >
                          <label className="mb-2 block text-sm font-bold text-green-900">
                            Enter other company name
                          </label>

                          <input
                            type="text"
                            value={answers.otherCompany}
                            onChange={(e) =>
                              updateAnswer(
                                "otherCompany",
                                e.target.value
                              )
                            }
                            placeholder="Enter company name..."
                            className={inputClass}
                          />
                        </motion.div>
                      )}
                    </>
                  )}

                  {/* STEP 4: COMPANY ISSUES */}
                  {question.type === "issues" && (
                    <>
                      {renderOptions(
                        productIssues,
                        "companyIssues"
                      )}

                      {answers.companyIssues.includes("Other") && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6"
                        >
                          <label className="mb-2 block text-sm font-bold text-green-900">
                            Describe your other issue
                          </label>

                          <textarea
                            rows={4}
                            maxLength={500}
                            value={answers.otherIssue}
                            onChange={(e) =>
                              updateAnswer(
                                "otherIssue",
                                e.target.value
                              )
                            }
                            placeholder="Tell us about the problem you face..."
                            className={`${inputClass} resize-none`}
                          />

                          <p className="mt-2 text-right text-xs text-gray-400">
                            {answers.otherIssue.length}/500
                          </p>
                        </motion.div>
                      )}
                    </>
                  )}

                  {/* STEP 5: PADKINGO IMPROVEMENTS */}
                  {question.type === "improvements" && (
                    <>
                      {renderOptions(
                        improvements,
                        "improvements"
                      )}

                      {answers.improvements.includes("Other") && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6"
                        >
                          <label className="mb-2 block text-sm font-bold text-green-900">
                            Your additional suggestions
                          </label>

                          <textarea
                            rows={4}
                            maxLength={500}
                            value={answers.otherImprovement}
                            onChange={(e) =>
                              updateAnswer(
                                "otherImprovement",
                                e.target.value
                              )
                            }
                            placeholder="What else should PadKINGO improve?"
                            className={`${inputClass} resize-none`}
                          />

                          <p className="mt-2 text-right text-xs text-gray-400">
                            {answers.otherImprovement.length}/500
                          </p>
                        </motion.div>
                      )}
                    </>
                  )}

                  {/* STEP 6: CONTACT */}
                  {question.type === "contact" && (
                    <div className="mt-8 space-y-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={answers.contact.name}
                        onChange={(e) =>
                          updateAnswer("contact", {
                            ...answers.contact,
                            name: e.target.value,
                          })
                        }
                        className={inputClass}
                      />

                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Phone Number (Optional)"
                        value={answers.contact.phone}
                        onChange={(e) =>
                          updateAnswer("contact", {
                            ...answers.contact,
                            phone: e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10),
                          })
                        }
                        className={inputClass}
                      />

                      <input
                        type="email"
                        placeholder="Email Address"
                        value={answers.contact.email}
                        onChange={(e) =>
                          updateAnswer("contact", {
                            ...answers.contact,
                            email: e.target.value,
                          })
                        }
                        className={inputClass}
                      />

                      <p className="text-xs text-gray-400">
                        Your email is required. Phone number is optional.
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Error */}
              {error && (
                <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </p>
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
                      <Loader2
                        size={16}
                        className="animate-spin"
                      />
                      Submitting...
                    </>
                  ) : (
                    <>
                      {step === questions.length - 1
                        ? "Submit Feedback"
                        : "Continue"}

                      {step === questions.length - 1 ? (
                        <Send size={16} />
                      ) : (
                        <ArrowRight size={16} />
                      )}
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
