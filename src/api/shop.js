import {
  getRequest,
  postRequest,
  patchRequest,
  noTokenGetRequest,
  noTokenPostRequest,
} from "../Helpers/index";
import Cookies from "js-cookie";
import { CATEGORIES, DEFAULT_PRODUCTS } from "../data/products";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const isLoggedIn = () => !!Cookies.get("padkingoo_token");

// Product images are stored as "/uploads/..." on the backend, or as full URLs.
export const imgUrl = (src) => {
  if (!src) return "";
  // Only backend uploads live on the API host; bundled assets are served by the site itself
  if (/^\/?uploads\//.test(src)) return `${API_URL}${src.startsWith("/") ? "" : "/"}${src}`;
  return src;
};

export const productImage = (p) => imgUrl(p?.images?.[0] || p?.image);

export const formatINR = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export const discountPct = (price, mrp) =>
  mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

export const errMsg = (error, fallback = "Something went wrong") =>
  error?.response?.data?.message || fallback;

// ─── Products ────────────────────────────────────────────────────────────────
const SORTERS = {
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
  newest: () => 0,
  default: (a, b) => (a.sortOrder || 0) - (b.sortOrder || 0),
};

const orderCategories = (cats = []) => [
  ...CATEGORIES.filter((c) => cats.includes(c)),
  ...cats.filter((c) => !CATEGORIES.includes(c)),
];

// API first; if it is down or has no products yet, show the default PadKingoo catalogue.
export const fetchProducts = async (params = {}) => {
  try {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    const res = await noTokenGetRequest(`products${qs ? `?${qs}` : ""}`);
    if (res.data?.data?.length) {
      return { ...res.data, categories: orderCategories(res.data.categories || []) };
    }
  } catch {
    // fall through to defaults
  }
  const data = [...DEFAULT_PRODUCTS].sort(SORTERS[params.sort] || SORTERS.default);
  return { data, categories: CATEGORIES, fallback: true };
};

export const fetchProduct = async (slug) => {
  try {
    const res = await noTokenGetRequest(`products/${encodeURIComponent(slug)}`);
    return res.data;
  } catch (error) {
    const product = DEFAULT_PRODUCTS.find((p) => p.slug === slug);
    if (!product) throw error;
    return {
      data: product,
      related: DEFAULT_PRODUCTS.filter((p) => p.category === product.category && p.slug !== slug),
      fallback: true,
    };
  }
};

// ─── Cart / Orders ───────────────────────────────────────────────────────────
export const quoteCart = async (items) => {
  const res = await noTokenPostRequest({
    url: "orders/quote",
    cred: { items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) },
  });
  return res.data.data;
};

export const placeOrder = async (payload) => {
  const res = await postRequest({ url: "orders", cred: payload });
  return res.data.data;
};

export const fetchMyOrders = async () => (await getRequest("orders/my")).data.data;

export const fetchMyOrder = async (id) => (await getRequest(`orders/my/${id}`)).data.data;

export const cancelMyOrder = async (id, reason) =>
  (await patchRequest({ url: `orders/my/${id}/cancel`, cred: { reason } })).data.data;

export const fetchProfile = async () => (await getRequest("auth/profile")).data.user;

export const ORDER_STATUS_META = {
  pending: { label: "Order Placed", color: "bg-amber-100 text-amber-800" },
  confirmed: { label: "Confirmed", color: "bg-sky-100 text-sky-800" },
  processing: { label: "Processing", color: "bg-indigo-100 text-indigo-800" },
  shipped: { label: "Shipped", color: "bg-violet-100 text-violet-800" },
  delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-800" },
  cancelled: { label: "Cancelled", color: "bg-rose-100 text-rose-700" },
};
