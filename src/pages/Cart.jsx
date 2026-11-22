import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  ArrowLeft,
  Heart,
  Check,
  Clock,
} from "lucide-react";

const COMING_SOON_IMAGE =
  "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcToJU3LpmgMrQ8KTYDC2uS7j3pPRVwB2ZzgqqyRE1lMK1iouYBICp2Z0OsF5iELGnGm_TNV774Oeq4Fe_g";

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCartItems([

    ]);
    setLoading(false);
  }, []);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = 0;
  const tax = 0;
  const total = 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5faf3] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />
          <p className="mt-4 text-emerald-800 font-semibold">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5faf3] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 hover:bg-emerald-50 transition border border-emerald-200 shadow-sm"
            >
              <ArrowLeft size={18} />
              Back to Home
            </button>
            <h1 className="text-3xl font-extrabold text-emerald-950">
              Shopping Cart
            </h1>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-800">
            <Clock size={14} />
            Products Comming Soon
          </span>
        </div>

        {/* Top Banner: Why ordering is currently unavailable */}


        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-emerald-100 bg-white p-12 text-center shadow-sm">
            <ShoppingCart
              size={48}
              className="mx-auto text-emerald-200 mb-4"
            />
            <h2 className="text-xl font-bold text-emerald-950 mb-2">
              Your cart is empty
            </h2>
            <p className="text-slate-600 mb-6">
              PadKingoo products are coming soon. Check back when launch goes
              live!
            </p>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-bold text-white hover:from-emerald-700 hover:to-teal-700 transition shadow-md"
            >
              Explore Upcoming Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm transition"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Blurred Product Image + Coming Soon Overlay */}
                    <div className="relative h-32 w-full sm:w-32 shrink-0 rounded-2xl bg-emerald-50 border border-emerald-100 overflow-hidden shadow-sm">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover blur-sm scale-105 opacity-75"
                      />
                      <div className="absolute inset-0 bg-emerald-950/35 flex items-center justify-center p-2">
                        <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-950 shadow">
                          Coming Soon
                        </span>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-lg text-emerald-950">
                          {item.name}
                        </h3>
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                          Coming Soon
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">
                        {item.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-700">
                          {item.type}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-3 py-1 font-semibold text-teal-700">
                          {item.flavor}
                        </span>
                      </div>

                      {/* Quantity Controls */}
                      <div className="mt-4 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition font-bold"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="w-8 text-center font-bold text-emerald-950 text-lg">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition font-bold"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Price (₹0) & Remove */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 transition shadow-sm"
                      >
                        <Trash2 size={18} />
                      </button>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">
                          ₹0 × {item.quantity}
                        </p>
                        <p className="text-xl font-extrabold text-emerald-700">
                          ₹0
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Status / Coming Soon Summary */}
            <div className="h-fit rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="mb-2 text-lg font-bold text-emerald-950">
                Order Summary
              </h2>
         

              <div className="space-y-3 border-b border-emerald-100 pb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-semibold text-emerald-950">
                    ₹{subtotal}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Tax</span>
                  <span className="font-semibold text-emerald-950">₹{tax}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Order Status</span>
                  <span className="font-bold text-amber-700">Coming Soon</span>
                </div>
              </div>

              <div className="mt-4 flex justify-between items-baseline">
                <span className="font-bold text-emerald-950">Total</span>
                <span className="text-2xl font-extrabold text-emerald-700">
                  ₹{total}
                </span>
              </div>

              <button
                type="button"
                disabled
                className="mt-6 w-full rounded-xl bg-slate-200 px-6 py-3.5 font-bold text-slate-500 cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Clock size={18} />
                Ordering Unavailable (Coming Soon)
              </button>

              <button
                type="button"
                onClick={() => navigate("/products")}
                className="mt-3 w-full rounded-xl border-2 border-emerald-200 px-6 py-3 font-bold text-emerald-700 hover:bg-emerald-50 transition"
              >
                Browse Upcoming Lineup
              </button>

              <div className="mt-6 space-y-2 rounded-xl bg-emerald-50 p-4 border border-emerald-100">
                <div className="flex gap-2">
                  <Heart size={16} className="shrink-0 text-emerald-700" />
                  <p className="text-xs text-emerald-800">
                    <strong>Coming Soon:</strong> Herbal pads with neem,
                    lavender &amp; rose care
                  </p>
                </div>
                <div className="flex gap-2">
                  <Check size={16} className="shrink-0 text-emerald-700" />
                  <p className="text-xs text-emerald-800">
                    <strong>No Charges Now:</strong> All preview rates are set to
                    ₹0 until launch
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}