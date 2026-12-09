import { useEffect, useRef, useState } from "react";

/**
 * Split OTP input — `length` single-digit boxes with auto-advance,
 * backspace navigation, paste support and numeric-only entry.
 *
 * Controlled by `value` (string of digits); `onChange(otp)` receives the
 * entered digits in order.
 */
export default function OtpInput({ value = "", onChange, length = 6, disabled = false, autoFocus = true }) {
  const [chars, setChars] = useState(() => Array(length).fill(""));
  const inputsRef = useRef([]);
  // Last value we emitted upward, so external `value` changes can be told
  // apart from our own emission round-tripping back in.
  const emittedRef = useRef("");

  // Sync from outside (parent cleared, or parent set a value itself)
  useEffect(() => {
    if (value === emittedRef.current) return;
    const incoming = String(value || "").replace(/\D/g, "").slice(0, length);
    setChars(Array.from({ length }, (_, i) => incoming[i] || ""));
    emittedRef.current = incoming;
  }, [value, length]);

  const focusBox = (i) => {
    const clamped = Math.max(0, Math.min(length - 1, i));
    inputsRef.current[clamped]?.focus();
  };

  const commit = (next, focusIndex = null) => {
    setChars(next);
    const out = next.filter(Boolean).join("").slice(0, length);
    emittedRef.current = out;
    onChange?.(out);
    if (focusIndex != null) focusBox(focusIndex);
  };

  const handleChange = (i, raw) => {
    const digit = String(raw || "").replace(/\D/g, "").slice(-1);
    const next = [...chars];
    next[i] = digit;
    commit(next, digit ? i + 1 : i);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...chars];
      if (next[i]) {
        next[i] = "";
        commit(next, i);
      } else if (i > 0) {
        next[i - 1] = "";
        commit(next, i - 1);
      }
    } else if (e.key === "Delete") {
      e.preventDefault();
      const next = [...chars];
      next[i] = "";
      commit(next, i);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusBox(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusBox(i + 1);
    } else if (e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
    }
  };

  const handlePaste = (i, e) => {
    e.preventDefault();
    const pasted = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, length - i);
    if (!pasted) return;
    const next = [...chars];
    for (let k = 0; k < pasted.length; k++) next[i + k] = pasted[k];
    commit(next, Math.min(i + pasted.length, length - 1));
  };

  return (
    <div
      className="flex items-center justify-center gap-1.5 sm:gap-2.5"
      role="group"
      aria-label="One-time verification code"
    >
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          disabled={disabled}
          autoFocus={autoFocus && i === 0}
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1} of ${length}`}
          value={chars[i]}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={(e) => handlePaste(i, e)}
          onFocus={(e) => e.target.select()}
          className={`h-14 w-11 rounded-xl border-2 bg-slate-50/70 text-center text-2xl font-extrabold text-emerald-950 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-50 sm:h-16 sm:w-12 ${
            chars[i] ? "border-emerald-400 bg-white" : "border-slate-200"
          }`}
        />
      ))}
    </div>
  );
}
