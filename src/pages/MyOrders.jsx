import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronRight, Package } from "lucide-react";

import { ORDER_STATUS_META, errMsg, fetchMyOrders, formatINR, imgUrl, isLoggedIn } from "../api/shop";

export const StatusBadge = ({ status }) => {
  const meta = ORDER_STATUS_META[status] || { label: status, color: "bg-slate-100 text-slate-700" };
  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${meta.color}`}>{meta.label}</span>;
};

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login?redirect=/orders", { replace: true });
      return;
    }
    fetchMyOrders()
      .then(setOrders)
      .catch((e) => {
        if (e?.response?.status === 401) navigate("/login?redirect=/orders", { replace: true });
        else setError(errMsg(e, "Couldn't load your orders"));
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#f5faf3] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center gap-4">
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-sm font-bold text-emerald-700 hover:bg-emerald-50"
          >
            <ArrowLeft size={16} /> Profile
          </Link>
          <h1 className="text-2xl font-extrabold text-emerald-950">My Orders</h1>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        ) : error ? (
          <p className="rounded-2xl bg-white p-8 text-center font-semibold text-rose-700">{error}</p>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-emerald-100 bg-white p-12 text-center">
            <Package size={44} className="mx-auto mb-3 text-emerald-200" />
            <p className="font-bold text-emerald-950">No orders yet</p>
            <Link to="/products" className="mt-4 inline-block rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white">
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {orders.map((o) => (
              <li key={o._id}>
                <Link
                  to={`/orders/${o._id}`}
                  className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm transition hover:border-emerald-300"
                >
                  <div className="flex -space-x-3">
                    {o.items.slice(0, 3).map((it, i) => (
                      <img
                        key={i}
                        src={imgUrl(it.image)}
                        alt=""
                        className="h-14 w-14 rounded-xl border-2 border-white bg-emerald-50 object-contain"
                      />
                    ))}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-emerald-950">#{o.orderNumber}</span>
                      <StatusBadge status={o.status} />
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {o.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Placed on {fmtDate(o.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-emerald-700">{formatINR(o.total)}</p>
                    <ChevronRight size={18} className="ml-auto mt-1 text-slate-400" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
