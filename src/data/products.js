/**
 * Default PadKingoo catalogue — shown when the API is unreachable or has no products.
 * Generated from she-care-backend/data/defaultProducts.js (keep the two in sync).
 */
import regularPadsImg from "../assets/regular-pads.webp";
import xlPadsImg from "../assets/xl-pads.webp";
import overnightPadsImg from "../assets/overnight-pads.webp";
import heavyFlowPadsImg from "../assets/heavy-flow-pads.webp";
import menstrualCupSmallImg from "../assets/products/menstrual-cup-small.svg";
import menstrualCupLargeImg from "../assets/products/menstrual-cup-large.svg";
import pantyLinersDailyImg from "../assets/products/panty-liners-daily.svg";
import pantyLinersLongImg from "../assets/products/panty-liners-long.svg";
import periodUnderwearClassicImg from "../assets/products/period-underwear-classic.svg";
import periodUnderwearOvernightImg from "../assets/products/period-underwear-overnight.svg";
import tamponsRegularImg from "../assets/products/tampons-regular.svg";
import tamponsSuperImg from "../assets/products/tampons-super.svg";

export const CATEGORIES = ["Sanitary Pads","Menstrual Cups","Panty Liners","Period Underwear","Tampons"];

export const categorySlug = (c = "") => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const DEFAULT_PRODUCTS = [
  {
    "_id": "regular-pads",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Regular Sanitary Pads",
    "slug": "regular-pads",
    "subtitle": "Everyday Comfort",
    "description": "Designed for everyday period care and your regular flow days with balanced comfort and breathability.",
    "category": "Sanitary Pads",
    "tag": "Daily Care",
    "features": [
      "Soft herbal top layer",
      "Breathable",
      "Leak-lock wings"
    ],
    "price": 99,
    "mrp": 129,
    "packSize": "Pack of 8",
    "sortOrder": 1,
    "images": [regularPadsImg]
  },
  {
    "_id": "xl-pads",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "XL Sanitary Pads",
    "slug": "xl-pads",
    "subtitle": "Extra Coverage",
    "description": "Crafted with extended length for added coverage, confidence, and all-day ease during active routines.",
    "category": "Sanitary Pads",
    "tag": "Extra Coverage",
    "features": [
      "Extra length",
      "All-day ease",
      "Skin friendly"
    ],
    "price": 129,
    "mrp": 159,
    "packSize": "Pack of 7",
    "sortOrder": 2,
    "images": [xlPadsImg]
  },
  {
    "_id": "overnight-pads",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Overnight Pads",
    "slug": "overnight-pads",
    "subtitle": "Night-time Care",
    "description": "Built for uninterrupted night-time comfort with wider back coverage so you can rest worry-free.",
    "category": "Sanitary Pads",
    "tag": "Night Care",
    "features": [
      "Wider back",
      "12-hour protection",
      "Rest worry-free"
    ],
    "price": 149,
    "mrp": 179,
    "packSize": "Pack of 6",
    "sortOrder": 3,
    "images": [overnightPadsImg]
  },
  {
    "_id": "heavy-flow-pads",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Heavy Flow Pads",
    "slug": "heavy-flow-pads",
    "subtitle": "For Heavy Flow Days",
    "description": "Engineered for high-absorption protection on heavier flow days with a soft, skin-friendly top layer.",
    "category": "Sanitary Pads",
    "tag": "Heavy Flow",
    "features": [
      "High absorption",
      "Soft top layer",
      "Leak protection"
    ],
    "price": 159,
    "mrp": 199,
    "packSize": "Pack of 6",
    "sortOrder": 4,
    "images": [heavyFlowPadsImg]
  },
  {
    "_id": "menstrual-cup-small",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "PadKingoo Menstrual Cup – Small",
    "slug": "menstrual-cup-small",
    "subtitle": "Reusable Comfort",
    "description": "A soft, medical-grade silicone cup for light to regular flow. Reusable for years — kinder to you and the planet.",
    "category": "Menstrual Cups",
    "tag": "Size S",
    "features": [
      "Medical-grade silicone",
      "Up to 10-hour wear",
      "Reusable for years"
    ],
    "price": 349,
    "mrp": 499,
    "packSize": "1 cup + pouch",
    "sortOrder": 10,
    "images": [menstrualCupSmallImg]
  },
  {
    "_id": "menstrual-cup-large",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "PadKingoo Menstrual Cup – Large",
    "slug": "menstrual-cup-large",
    "subtitle": "Reusable Comfort",
    "description": "Higher capacity cup for regular to heavy flow, with a flexible rim for a secure, leak-free seal.",
    "category": "Menstrual Cups",
    "tag": "Size L",
    "features": [
      "Higher capacity",
      "Flexible rim",
      "Odour-free"
    ],
    "price": 379,
    "mrp": 549,
    "packSize": "1 cup + pouch",
    "sortOrder": 11,
    "images": [menstrualCupLargeImg]
  },
  {
    "_id": "panty-liners-daily",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Daily Fresh Panty Liners",
    "slug": "panty-liners-daily",
    "subtitle": "Everyday Freshness",
    "description": "Ultra-thin herbal liners for spotting, light days and everyday freshness you'll barely notice.",
    "category": "Panty Liners",
    "tag": "Ultra Thin",
    "features": [
      "Ultra thin",
      "Neem-inspired freshness",
      "Individually wrapped"
    ],
    "price": 89,
    "mrp": 119,
    "packSize": "Pack of 30",
    "sortOrder": 20,
    "images": [pantyLinersDailyImg]
  },
  {
    "_id": "panty-liners-long",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Long Panty Liners",
    "slug": "panty-liners-long",
    "subtitle": "Extra Length Freshness",
    "description": "Longer liners for more coverage on the last days of your period or for everyday confidence.",
    "category": "Panty Liners",
    "tag": "Long",
    "features": [
      "Extra coverage",
      "Breathable",
      "Soft cotton feel"
    ],
    "price": 109,
    "mrp": 139,
    "packSize": "Pack of 24",
    "sortOrder": 21,
    "images": [pantyLinersLongImg]
  },
  {
    "_id": "period-underwear-classic",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Classic Period Underwear",
    "slug": "period-underwear-classic",
    "subtitle": "Pad-free Protection",
    "description": "Leak-proof, washable period brief with a built-in absorbent layer — comfortable enough for every day.",
    "category": "Period Underwear",
    "tag": "Classic Brief",
    "features": [
      "Leak-proof layers",
      "Washable & reusable",
      "Breathable cotton"
    ],
    "price": 449,
    "mrp": 599,
    "packSize": "1 brief · S–XXL",
    "sortOrder": 30,
    "images": [periodUnderwearClassicImg]
  },
  {
    "_id": "period-underwear-overnight",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Overnight Period Underwear",
    "slug": "period-underwear-overnight",
    "subtitle": "All-night Protection",
    "description": "High-waist design with extended back coverage for heavy flow and worry-free sleep.",
    "category": "Period Underwear",
    "tag": "High Waist",
    "features": [
      "Heavy-flow absorbency",
      "High waist fit",
      "Extended back"
    ],
    "price": 549,
    "mrp": 699,
    "packSize": "1 brief · S–XXL",
    "sortOrder": 31,
    "images": [periodUnderwearOvernightImg]
  },
  {
    "_id": "tampons-regular",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Herbal Tampons – Regular",
    "slug": "tampons-regular",
    "subtitle": "Freedom to Move",
    "description": "Soft, discreet tampons for regular flow days — perfect for sports, swimming and travel.",
    "category": "Tampons",
    "tag": "Regular",
    "features": [
      "Discreet",
      "Easy to use",
      "Active-day ready"
    ],
    "price": 199,
    "mrp": 249,
    "packSize": "Pack of 16",
    "sortOrder": 40,
    "images": [tamponsRegularImg]
  },
  {
    "_id": "tampons-super",
    "status": "coming_soon",
    "stock": 0,
    "featured": true,
    "name": "Herbal Tampons – Super",
    "slug": "tampons-super",
    "subtitle": "Freedom to Move",
    "description": "Higher absorbency tampons for heavier days, with the same soft and discreet design.",
    "category": "Tampons",
    "tag": "Super",
    "features": [
      "High absorbency",
      "Discreet",
      "Comfortable fit"
    ],
    "price": 229,
    "mrp": 279,
    "packSize": "Pack of 16",
    "sortOrder": 41,
    "images": [tamponsSuperImg]
  }
];
