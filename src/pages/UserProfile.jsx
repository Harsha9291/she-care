import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  User,
  LogOut,
  ArrowLeft,
  Edit2,
  Save,
  X,
  CheckCircle2,
  Package,
  ChevronRight,
} from "lucide-react";
import LogoImg from "../assets/PadKINGO Herbal Care Logo.webp";
import { putRequest, getRequest } from "../Helpers/index";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [user, setUser] = useState(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const [editData, setEditData] = useState({
    name: "",
    phone: "",
  });

  const clearFeedback = () => setFeedback({ type: "", text: "" });

  useEffect(() => {
    fetchProfile();
  }, []);

  const getInitials = (name = "") => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "PK";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await getRequest("auth/profile");

      if (response?.status === 200) {
        const data = response.data;
        setUser(data.user);
        setEditData({
          name: data.user?.name || "",
          phone: data.user?.phone || "",
        });
      } else {
        Cookies.remove("padkingoo_token");
        navigate("/login");
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
      Cookies.remove("padkingoo_token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!editData.name.trim()) {
      setFeedback({ type: "error", text: "Name cannot be empty." });
      return;
    }

    setSavingProfile(true);
    clearFeedback();
    try {
      const response = await putRequest({
        url: "auth/profile",
        cred: {
          name: editData.name.trim(),
          phone: editData.phone.trim(),
        },
      });

      if (response?.status === 200) {
        const updatedUser = response.data.user || {
          ...user,
          name: editData.name.trim(),
          phone: editData.phone.trim(),
        };
        setUser(updatedUser);
        setIsEditingProfile(false);
        setFeedback({ type: "success", text: "Profile updated." });
      } else {
        setFeedback({
          type: "error",
          text: response?.data?.message || "Could not update profile.",
        });
      }
    } catch (error) {
      console.error("Profile update error:", error);
      setFeedback({
        type: "error",
        text:
          error?.response?.data?.message ||
          "Network error while saving changes.",
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = () => {
    Cookies.remove("padkingoo_token");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6faf4] flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-flex h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />
          <p className="mt-3 text-sm font-medium text-emerald-800">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f6faf4] flex items-center justify-center p-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm max-w-sm w-full">
          <p className="text-sm font-semibold text-rose-700">
            Please login first
          </p>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6faf4] py-8 px-4 text-slate-800">
      <div className="mx-auto max-w-lg">
        {/* Top Bar */}
        <div className="mb-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
          >
            <ArrowLeft size={16} />
            Home
          </button>

          <img
            src={LogoImg}
            alt="PadKINGO Herbal Care Logo"
            className="h-9 w-auto object-contain"
          />
        </div>

        {/* Main Profile Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
          {/* Header + Edit Toggle */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div>
              <h1 className="text-xl font-bold text-slate-900">My Profile</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Account information
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                clearFeedback();
                setEditData({
                  name: user.name || "",
                  phone: user.phone || "",
                });
                setIsEditingProfile((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                isEditingProfile
                  ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              {isEditingProfile ? (
                <>
                  <X size={14} />
                  Cancel
                </>
              ) : (
                <>
                  <Edit2 size={14} />
                  Edit
                </>
              )}
            </button>
          </div>

          {/* Feedback Message */}
          {feedback.text && (
            <div
              role="status"
              className={`mt-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                feedback.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-rose-200 bg-rose-50 text-rose-700"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
              ) : (
                <X size={15} className="shrink-0 text-rose-600" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Avatar & Name */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-xl font-bold text-white">
              {getInitials(user.name)}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-slate-900">
                {user.name}
              </h2>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>
          </div>

          {/* View Mode vs Edit Mode */}
          {isEditingProfile ? (
            <form onSubmit={handleSaveProfile} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    required
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="tel"
                    value={editData.phone}
                    onChange={(e) =>
                      setEditData({ ...editData, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
              >
                <Save size={15} />
                {savingProfile ? "Saving..." : "Save Changes"}
              </button>
            </form>
          ) : (
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <Mail size={18} className="shrink-0 text-emerald-600" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-slate-400">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-slate-800">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <Phone size={18} className="shrink-0 text-emerald-600" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-slate-400">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-slate-800">
                    {user.phone || "Not added"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="mt-6 flex w-full items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/60 p-3.5 text-left transition hover:bg-emerald-100"
          >
            <Package size={18} className="shrink-0 text-emerald-600" />
            <span className="flex-1 text-sm font-semibold text-emerald-900">My Orders</span>
            <ChevronRight size={16} className="text-emerald-700" />
          </button>

          {/* Logout */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}