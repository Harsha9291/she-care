/**
 * Default feedback-survey questions — shown when the API is unreachable.
 * Generated from she-care-backend/data/defaultSurveyQuestions.js (keep in sync).
 * The live questions are managed in Admin → Survey Questions.
 */
export const DEFAULT_SURVEY_QUESTIONS = [
  {
    key: "age",
    title: "How old are you?",
    subtitle: "Your age helps us understand your period care needs.",
    section: "Getting Started",
    type: "number",
    required: true,
    min: 10,
    max: 100,
    placeholder: "Enter your age",
    order: 1,
  },
  {
    key: "product",
    title: "Which period care products do you use?",
    subtitle: "Select all the products you currently use or are interested in.",
    section: "Your Products",
    type: "multi",
    required: true,
    options: [
      {
        label: "Sanitary Pads",
        icon: "🌸",
        description: "Comfort and protection during periods",
      },
      {
        label: "Menstrual Cups",
        icon: "🌷",
        description: "Reusable period care solution",
      },
      {
        label: "Panty Liners",
        icon: "🌼",
        description: "Everyday freshness and protection",
      },
      {
        label: "Period Underwear",
        icon: "💗",
        description: "Comfortable period underwear",
      },
      {
        label: "Tampons",
        icon: "✨",
        description: "Convenient period protection",
      },
    ],
    order: 2,
  },
  {
    key: "company",
    title: "Which company's products do you use?",
    subtitle: "Select all the brands you have used.",
    section: "Your Brands",
    type: "multi",
    required: true,
    options: [
      {
        label: "Whisper",
      },
      {
        label: "Stayfree",
      },
      {
        label: "Sofy",
      },
    ],
    allowOther: true,
    otherLabel: "Others",
    otherPlaceholder: "Enter company name...",
    order: 3,
  },
  {
    key: "companyIssues",
    title: "What issues do you face with these products?",
    subtitle:
      "Select all the problems you have experienced with existing company products.",
    section: "Your Experience",
    type: "multi",
    required: true,
    options: [
      {
        label: "Leakage problems",
      },
      {
        label: "Rashes or itching",
      },
      {
        label: "Skin irritation",
      },
      {
        label: "Bad smell",
      },
      {
        label: "Discomfort while moving",
      },
      {
        label: "Poor absorption",
      },
      {
        label: "Not breathable",
      },
      {
        label: "Too thick or bulky",
      },
      {
        label: "Poor adhesive quality",
      },
      {
        label: "High price",
      },
      {
        label: "Poor product quality",
      },
      {
        label: "Uncomfortable material",
      },
      {
        label: "No major problem",
      },
    ],
    allowOther: true,
    otherLabel: "Other",
    otherPlaceholder: "Tell us about the problem you face...",
    order: 4,
  },
  {
    key: "improvements",
    title: "What changes would you like in PadKINGO?",
    subtitle:
      "Select multiple improvements you would love to see in our products.",
    section: "Your Suggestions",
    type: "multi",
    required: true,
    options: [
      {
        label: "Better leak protection",
      },
      {
        label: "More comfortable and softer material",
      },
      {
        label: "Herbal / natural ingredients",
      },
      {
        label: "Skin-friendly material",
      },
      {
        label: "Better absorption",
      },
      {
        label: "Odour control",
      },
      {
        label: "More breathable design",
      },
      {
        label: "Affordable pricing",
      },
      {
        label: "Eco-friendly packaging",
      },
      {
        label: "Better product quality",
      },
      {
        label: "More product sizes",
      },
    ],
    allowOther: true,
    otherLabel: "Other",
    otherPlaceholder: "What else should PadKINGO improve?",
    order: 5,
  },
];
