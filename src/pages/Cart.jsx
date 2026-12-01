import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Minus, Plus, ShoppingCart, Trash2, Truck } from "lucide-react";

import { useCart } from "../context/CartContext";
import { errMsg, formatINR, imgUrl, isLoggedIn, quoteCart } from "../api/shop";

export default function Cart() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, syncFromQuote } = useCart();
  const [quote, setQuote] = useState(null);
  const [quoting, setQuoting] = useState(false);
  const [error, setError] = useState("");

  // Only re-quote when ids/quantities change (not when sync updates prices)
  const cartKey = useMemo(() => items.map((i) => `${i.productId}:${i.quantity}`).join("|"), [items]);

  useEffect(() => {
    if (!items.length) {
      setQuote(null);
      return;
    }
    let alive = true;
    setQuoting(true);
    const t = setTimeout(() => {
      quoteCart(items)
        .then((q) => {
          if (!alive) return;
          setQuote(q);
          syncFromQuote(q.lines);
          setError("");
        })
        .catch((e) => alive && setError(errMsg(e, "Couldn't refresh prices. Check your connection.")))
        .finally(() => alive && setQuoting(false));
    }, 300);
    return () => {
      alive = false;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartKey]);

  const issueFor = (id) => quote?.issues?.find((i) => i.productId === id);
  const hasIssues = (quote?.issues?.length || 0) > 0;

  const checkout = () => {
    if (!isLoggedIn()) navigate("/login?redirect=/checkout");
    else navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-[#f5faf3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
          >
            <ArrowLeft size={18} />
            Continue shopping
          </button>
          <h1 className="text-3xl font-extrabold text-emerald-950">Shopping Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-emerald-100 bg-white p-12 text-center shadow-sm">
            <ShoppingCart size={48} className="mx-auto mb-4 text-emerald-200" />
            <h2 className="mb-2 text-xl font-bold text-emerald-950">Your cart is empty</h2>
            <p className="mb-6 text-slate-600">Add some herbal comfort to get started.</p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:from-emerald-700 hover:to-teal-700"
            >
              Shop products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {items.map((item) => {
                const issue = issueFor(item.productId);
                return (
                  <div
                    key={item.productId}
                    className={`rounded-2xl border bg-white p-4 shadow-sm ${issue ? "border-amber-300" : "border-emerald-100"}`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row">
                      <Link
                        to={`/products/${item.slug}`}
                        className="h-32 w-full shrink-0 overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50 sm:w-32"
                      >
                        <img src={imgUrl(item.image)} alt={item.name} className="h-full w-full object-contain" />
                      </Link>

                      <div className="flex-1">
                        <Link to={`/products/${item.slug}`}>
                          <h3 className="text-lg font-bold text-emerald-950 hover:text-emerald-700">{item.name}</h3>
                        </Link>
                        {item.packSize && <p className="text-xs text-slate-500">{item.packSize}</p>}
                        <p className="mt-1 text-sm font-semibold text-emerald-800">{formatINR(item.price)}</p>

                        {issue && (
                          <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                            <AlertTriangle size={14} /> {issue.message}
                          </p>
                        )}

                        <div className="mt-4 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 transition hover:bg-emerald-200"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={18} />
                          </button>
                          <span className="w-8 text-center text-lg font-bold text-emerald-950">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            disabled={item.stock !== undefined && item.quantity >= item.stock}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 transition hover:bg-emerald-200 disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            <Plus size={18} />
                          </button>
                          {issue?.available > 0 && (
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.productId, issue.available)}
                              className="text-xs font-bold text-emerald-700 underline"
                            >
                              Set to {issue.available}
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-rose-700 shadow-sm transition hover:bg-rose-200"
                          aria-label="Remove item"
                        >
                          <Trash2 size={18} />
                        </button>
                        <p className="text-xl font-extrabold text-emerald-700">
                          {formatINR(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="h-fit rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="mb-4 text-lg font-bold text-emerald-950">Order Summary</h2>

              <div className="space-y-3 border-b border-emerald-100 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-semibold text-emerald-950">{formatINR(quote?.subtotal ?? 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Shipping</span>
                  <span className="font-semibold text-emerald-950">
                    {quote?.shippingFee ? formatINR(quote.shippingFee) : "FREE"}
                  </span>
                </div>
                {quote?.shippingRule?.fee > 0 && quote?.shippingRule?.freeAbove > 0 && quote.shippingFee > 0 && (
                  <p className="flex items-center gap-1.5 text-xs text-emerald-700">
                    <Truck size={14} />
                    Add {formatINR(quote.shippingRule.freeAbove - quote.subtotal)} more for free shipping
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="font-bold text-emerald-950">Total</span>
                <span className="text-2xl font-extrabold text-emerald-700">
                  {quoting && !quote ? "…" : formatINR(quote?.total ?? 0)}
                </span>
              </div>

              {error && <p className="mt-3 text-xs font-semibold text-rose-600">{error}</p>}
              {hasIssues && (
                <p className="mt-3 text-xs font-semibold text-amber-700">
                  Fix the highlighted items to continue.
                </p>
              )}

              <button
                type="button"
                onClick={checkout}
                disabled={quoting || hasIssues || !quote?.lines?.length}
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 font-bold text-white shadow-md transition hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300"
              >
                {quoting ? "Updating…" : "Proceed to checkout"}
              </button>
              <p className="mt-3 text-center text-xs text-slate-500">Cash on delivery · Prices include taxes</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
