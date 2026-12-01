import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MapPin, XCircle } from "lucide-react";

import { ORDER_STATUS_META, cancelMyOrder, errMsg, fetchMyOrder, formatINR, imgUrl, isLoggedIn } from "../api/shop";
import { StatusBadge, fmtDate } from "./MyOrders";

const FLOW = ["pending", "confirmed", "processing", "shipped", "delivered"];

export default function OrderDetails() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const justPlaced = params.get("placed") === "1";

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate(`/login?redirect=/orders/${id}`, { replace: true });
      return;
    }
    fetchMyOrder(id)
      .then(setOrder)
      .catch((e) => setError(errMsg(e, "Order not found")))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const cancel = async () => {
    if (!window.confirm("Cancel this order?")) return;
    setCancelling(true);
    try {
      setOrder(await cancelMyOrder(order._id, "Cancelled by customer"));
    } catch (e) {
      alert(errMsg(e, "Couldn't cancel this order"));
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f5faf3]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#f5faf3] p-6">
        <p className="font-bold text-rose-700">{error}</p>
        <Link to="/orders" className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white">
          My orders
        </Link>
      </div>
    );
  }

  const cancelled = order.status === "cancelled";
  const stepIndex = FLOW.indexOf(order.status);
  const canCancel = ["pending", "confirmed"].includes(order.status);
  const a = order.shippingAddress;

  return (
    <div className="min-h-screen bg-[#f5faf3] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link to="/orders" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
          <ArrowLeft size={16} /> My orders
        </Link>

        {justPlaced && (
          <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <CheckCircle2 className="shrink-0 text-emerald-600" size={32} />
            <div>
              <p className="text-lg font-extrabold text-emerald-950">Thank you! Your order is placed.</p>
              <p className="text-sm text-emerald-800">
                Order #{order.orderNumber} · Pay {formatINR(order.total)} on delivery.
              </p>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-emerald-950">Order #{order.orderNumber}</h1>
              <p className="text-xs text-slate-500">Placed on {fmtDate(order.createdAt)}</p>
            </div>
            <StatusBadge status={order.status} />
          </div>

          {/* TIMELINE */}
          {cancelled ? (
            <div className="mt-6 flex items-center gap-2 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
              <XCircle size={18} /> This order was cancelled{order.cancelReason ? ` — ${order.cancelReason}` : ""}.
            </div>
          ) : (
            <ol className="mt-8 grid grid-cols-5 gap-1">
              {FLOW.map((s, i) => {
                const done = i <= stepIndex;
                return (
                  <li key={s} className="flex flex-col items-center text-center">
                    <div className="flex w-full items-center">
                      <div className={`h-1 flex-1 ${i === 0 ? "invisible" : done ? "bg-emerald-500" : "bg-slate-200"}`} />
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          done ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {i + 1}
                      </div>
                      <div
                        className={`h-1 flex-1 ${i === FLOW.length - 1 ? "invisible" : i < stepIndex ? "bg-emerald-500" : "bg-slate-200"}`}
                      />
                    </div>
                    <span className={`mt-2 text-[11px] font-semibold ${done ? "text-emerald-800" : "text-slate-400"}`}>
                      {ORDER_STATUS_META[s].label}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
          {order.trackingId && (
            <p className="mt-5 text-sm text-slate-600">
              Tracking ID: <span className="font-bold text-emerald-900">{order.trackingId}</span>
            </p>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm md:col-span-2">
            <h2 className="mb-4 font-bold text-emerald-950">Items</h2>
            <ul className="divide-y divide-emerald-50">
              {order.items.map((it) => (
                <li key={String(it.product)} className="flex items-center gap-4 py-3">
                  <img src={imgUrl(it.image)} alt="" className="h-16 w-16 rounded-xl bg-emerald-50 object-contain" />
                  <div className="flex-1">
                    <Link to={`/products/${it.slug}`} className="font-semibold text-emerald-950 hover:underline">
                      {it.name}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {it.quantity} × {formatINR(it.price)}
                    </p>
                  </div>
                  <span className="font-bold">{formatINR(it.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1.5 border-t border-emerald-100 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span>{formatINR(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Shipping</span>
                <span>{order.shippingFee ? formatINR(order.shippingFee) : "FREE"}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-emerald-800">
                <span>Total</span>
                <span>{formatINR(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="mb-3 flex items-center gap-2 font-bold text-emerald-950">
                <MapPin size={18} className="text-emerald-600" /> Delivery to
              </h2>
              <p className="text-sm font-semibold">{a.fullName}</p>
              <p className="text-sm text-slate-600">
                {a.line1}
                {a.line2 && `, ${a.line2}`}
                {a.landmark && `, near ${a.landmark}`}
                <br />
                {a.city}, {a.state} – {a.pincode}
                <br />
                {a.phone}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="mb-2 font-bold text-emerald-950">Payment</h2>
              <p className="text-sm text-slate-600">Cash on Delivery</p>
              <p className="mt-1 text-xs font-semibold capitalize text-slate-500">Status: {order.paymentStatus}</p>
            </div>
            <Link
              to={`/contact?topic=order&order=${order.orderNumber}`}
              className="block w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-center text-sm font-bold text-emerald-700 hover:bg-emerald-50"
            >
              Need help with this order?
            </Link>
            {canCancel && (
              <button
                type="button"
                onClick={cancel}
                disabled={cancelling}
                className="w-full rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
              >
                {cancelling ? "Cancelling…" : "Cancel order"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
