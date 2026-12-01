import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Banknote, Lock, MapPin } from "lucide-react";

import { useCart } from "../context/CartContext";
import { errMsg, fetchProfile, formatINR, imgUrl, isLoggedIn, placeOrder, quoteCart } from "../api/shop";

const EMPTY = { fullName: "", phone: "", line1: "", line2: "", landmark: "", city: "", state: "", pincode: "" };

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal",
];

const validate = (a) => {
  const e = {};
  if (!a.fullName.trim()) e.fullName = "Required";
  if (!/^[6-9]\d{9}$/.test(a.phone.trim())) e.phone = "Enter a valid 10-digit mobile number";
  if (!a.line1.trim()) e.line1 = "Required";
  if (!a.city.trim()) e.city = "Required";
  if (!a.state) e.state = "Required";
  if (!/^\d{6}$/.test(a.pincode.trim())) e.pincode = "Enter a 6-digit pincode";
  return e;
};

function Field({ label, error, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-slate-700">{label}</span>
      <input
        {...props}
        className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:bg-white ${
          error ? "border-rose-400" : "border-slate-200 focus:border-emerald-500"
        }`}
      />
      {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  );
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, clearCart, syncFromQuote } = useCart();

  const [address, setAddress] = useState(EMPTY);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login?redirect=/checkout", { replace: true });
      return;
    }
    if (!items.length) {
      navigate("/cart", { replace: true });
      return;
    }
    Promise.all([fetchProfile().catch(() => null), quoteCart(items)])
      .then(([user, q]) => {
        setQuote(q);
        syncFromQuote(q.lines);
        if (q.issues.length) setError(q.issues[0].message);
        const saved = user?.savedAddress;
        setAddress({
          ...EMPTY,
          fullName: saved?.fullName || user?.name || "",
          phone: saved?.phone || (user?.phone || "").replace(/\D/g, "").slice(-10),
          ...(saved ? Object.fromEntries(Object.entries(saved).filter(([k, v]) => v && k in EMPTY)) : {}),
        });
      })
      .catch((e) => setError(errMsg(e, "Couldn't load checkout")))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k) => (e) => {
    const v = k === "phone" || k === "pincode" ? e.target.value.replace(/\D/g, "") : e.target.value;
    setAddress((a) => ({ ...a, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(address);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setPlacing(true);
    setError("");
    try {
      const order = await placeOrder({
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        shippingAddress: address,
        paymentMethod: "cod",
        notes,
      });
      clearCart();
      navigate(`/orders/${order._id}?placed=1`, { replace: true });
    } catch (err) {
      if (err?.response?.status === 401) {
        navigate("/login?redirect=/checkout");
        return;
      }
      setError(errMsg(err, "Couldn't place your order. Please try again."));
      if (err?.response?.status === 409) {
        quoteCart(items).then(setQuote).catch(() => {});
      }
    } finally {
      setPlacing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f5faf3]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />
      </div>
    );
  }

  const blocked = !quote || quote.issues.length > 0 || !quote.lines.length;

  return (
    <div className="min-h-screen bg-[#f5faf3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 shadow-sm hover:bg-emerald-50"
          >
            <ArrowLeft size={18} /> Back to cart
          </Link>
          <h1 className="text-3xl font-extrabold text-emerald-950">Checkout</h1>
        </div>

        <form onSubmit={submit} className="grid grid-cols-1 gap-8 lg:grid-cols-3" noValidate>
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-emerald-950">
                <MapPin size={20} className="text-emerald-600" /> Delivery address
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" value={address.fullName} onChange={set("fullName")} error={errors.fullName} autoComplete="name" />
                <Field label="Mobile number" value={address.phone} onChange={set("phone")} error={errors.phone} inputMode="numeric" maxLength={10} autoComplete="tel-national" />
                <Field label="House / flat, street" className="sm:col-span-2" value={address.line1} onChange={set("line1")} error={errors.line1} autoComplete="address-line1" />
                <Field label="Area, locality (optional)" className="sm:col-span-2" value={address.line2} onChange={set("line2")} autoComplete="address-line2" />
                <Field label="Landmark (optional)" value={address.landmark} onChange={set("landmark")} />
                <Field label="Pincode" value={address.pincode} onChange={set("pincode")} error={errors.pincode} inputMode="numeric" maxLength={6} autoComplete="postal-code" />
                <Field label="City" value={address.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" />
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-700">State</span>
                  <select
                    value={address.state}
                    onChange={set("state")}
                    className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm outline-none ${
                      errors.state ? "border-rose-400" : "border-slate-200 focus:border-emerald-500"
                    }`}
                  >
                    <option value="">Select state</option>
                    {STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.state && <span className="mt-1 block text-xs text-rose-600">{errors.state}</span>}
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-700">Order notes (optional)</span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  maxLength={500}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:bg-white"
                />
              </label>
            </section>

            <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-emerald-950">Payment</h2>
              <div className="flex items-center gap-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 p-4">
                <Banknote className="text-emerald-700" />
                <div>
                  <p className="font-bold text-emerald-950">Cash on Delivery</p>
                  <p className="text-xs text-slate-600">Pay in cash or UPI when your order arrives.</p>
                </div>
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="mb-4 text-lg font-bold text-emerald-950">Order summary</h2>
            <ul className="space-y-3 border-b border-emerald-100 pb-4">
              {(quote?.lines || []).map((l) => (
                <li key={l.product} className="flex items-center gap-3">
                  <img src={imgUrl(l.image)} alt="" className="h-12 w-12 rounded-lg bg-emerald-50 object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-emerald-950">{l.name}</p>
                    <p className="text-xs text-slate-500">
                      {l.quantity} × {formatINR(l.price)}
                    </p>
                  </div>
                  <span className="text-sm font-bold">{formatINR(l.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-b border-emerald-100 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-semibold">{formatINR(quote?.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Shipping</span>
                <span className="font-semibold">{quote?.shippingFee ? formatINR(quote.shippingFee) : "FREE"}</span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-bold text-emerald-950">Total</span>
              <span className="text-2xl font-extrabold text-emerald-700">{formatINR(quote?.total)}</span>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                {error}{" "}
                {blocked && (
                  <Link to="/cart" className="underline">
                    Update cart
                  </Link>
                )}
              </p>
            )}

            <button
              type="submit"
              disabled={placing || blocked}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 font-bold text-white shadow-md transition hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300"
            >
              <Lock size={16} />
              {placing ? "Placing order…" : `Place order · ${formatINR(quote?.total)}`}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
