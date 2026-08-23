import React, {
  useState,
  useEffect,
  useRef,
  useId,
  useCallback,
  useMemo,
} from "react";

const STORAGE_KEY = "shopinfinity:contact_form_v1";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  contactMethod: "email",
};

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Invalid email";
  if (form.phone && !/^[0-9+\s()-]{7,20}$/.test(form.phone))
    errors.phone = "Invalid phone";
  if (!form.subject.trim()) errors.subject = "Please select a subject";
  if (!form.message.trim() || form.message.trim().length < 10)
    errors.message = "Message should be at least 10 characters";
  return errors;
}

export default function ContactForm({ setBanner }) {
  const id = useId();
  const formRef = useRef(null);
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialForm;
    } catch {
      return initialForm;
    }
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  const hasErrors = useMemo(
    () => Object.keys(errors).length > 0,
    [errors]
  );

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
      } catch {}
    }, 400);
    return () => clearTimeout(t);
  }, [form]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  const presets = [
    "Order inquiry",
    "Returns & Refund",
    "Partnerships",
    "Technical issue",
    "Other",
  ];

  const handleSubmit = useCallback(
    async (e) => {
      e?.preventDefault();
      const v = validate(form);
      setErrors(v);
      if (Object.keys(v).length > 0) {
        setToast({
          type: "error",
          text: "Please fix the highlighted fields",
        });
        return;
      }

      setSending(true);
      try {
        const res = await fetch("/api/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();

        if (data.success) {
          setBanner("✅ Your message has been sent successfully!");
          setToast({ type: "success", text: data.message });
          localStorage.removeItem(STORAGE_KEY);
          setForm(initialForm);
        } else {
          throw new Error(data.message);
        }
      } catch (err) {
        console.error(err);
        setToast({ type: "error", text: "Failed to send. Try again later." });
      } finally {
        setSending(false);
      }
    },
    [form, setBanner]
  );

  const handleReset = useCallback(() => {
    setForm(initialForm);
    setErrors({});
    localStorage.removeItem(STORAGE_KEY);
    setToast({ type: "info", text: "Draft cleared" });
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow p-6 sm:p-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Contact us</h2>
        <div className="text-sm text-slate-500">
          We typically reply within 24 hours
        </div>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Name + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label>
            <span className="text-sm font-medium">Full name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none ${
                errors.name ? "border-red-400" : "border-slate-200"
              }`}
              placeholder="Your full name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <div className="text-xs text-red-500">{errors.name}</div>}
          </label>

          <label>
            <span className="text-sm font-medium">Email</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none ${
                errors.email ? "border-red-400" : "border-slate-200"
              }`}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
            />
            {errors.email && <div className="text-xs text-red-500">{errors.email}</div>}
          </label>
        </div>

        {/* Phone + Preferred Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label>
            <span className="text-sm font-medium">Phone (optional)</span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none ${
                errors.phone ? "border-red-400" : "border-slate-200"
              }`}
              placeholder="+92 3xx xxx xxxx"
            />
            {errors.phone && <div className="text-xs text-red-500">{errors.phone}</div>}
          </label>

          <label>
            <span className="text-sm font-medium">Preferred contact</span>
            <select
              name="contactMethod"
              value={form.contactMethod}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-3 py-2"
            >
              <option value="email">Email</option>
              <option value="phone">Phone</option>
            </select>
          </label>
        </div>

        {/* Subject Presets */}
        <label>
          <span className="text-sm font-medium">Subject</span>
          <div className="mt-2 flex gap-2 flex-wrap">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setForm((f) => ({ ...f, subject: p }))}
                className={`text-sm px-3 py-1 rounded-full border ${
                  form.subject === p ? "bg-indigo-600 text-white border-indigo-600" : "bg-white"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Or type custom subject"
            className="mt-2 w-full rounded-lg border px-3 py-2 outline-none border-slate-200"
          />
          {errors.subject && <div className="text-xs text-red-500">{errors.subject}</div>}
        </label>

        {/* Message */}
        <label>
          <span className="text-sm font-medium">Message</span>
          <textarea
            name="message"
            rows={6}
            value={form.message}
            onChange={handleChange}
            className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none resize-y ${
              errors.message ? "border-red-400" : "border-slate-200"
            }`}
            placeholder="Tell us more about your request..."
          />
          {errors.message && <div className="text-xs text-red-500">{errors.message}</div>}
        </label>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={sending}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send message"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="border px-4 py-2 rounded-lg text-sm"
          >
            Clear draft
          </button>
        </div>
      </form>

      {/* ⭐ Feedback rating block */}
      <FeedbackBlock onRate={(r) => setToast({ type: "info", text: `Thanks for rating ${r}★` })} />

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={`mt-4 inline-block rounded-lg px-4 py-2 text-sm ${
            toast.type === "success"
              ? "bg-emerald-100 text-emerald-800"
              : toast.type === "error"
              ? "bg-red-100 text-red-800"
              : "bg-slate-100 text-slate-800"
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}

/* FeedbackBlock - stars rating */
function FeedbackBlock({ onRate }) {
  const [rating, setRating] = useState(0);
  const stars = useMemo(() => [1, 2, 3, 4, 5], []);
  return (
    <div className="mt-5 border-t pt-4 flex items-center justify-between gap-4">
      <div>
        <div className="text-xs text-slate-500">How helpful is this page?</div>
        <div className="mt-2 flex items-center gap-2">
          {stars.map((s) => (
            <button
              key={s}
              onClick={() => {
                setRating(s);
                onRate?.(s);
              }}
              className={`text-lg ${s <= rating ? "text-yellow-400" : "text-slate-300"}`}
              aria-label={`${s} star`}
            >
              ★
            </button>
          ))}
        </div>
      </div>
      <div className="text-xs text-slate-500">Your input helps improve our support.</div>
    </div>
  );
}
