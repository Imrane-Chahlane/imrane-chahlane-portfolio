import { Send } from "lucide-react";
import { useState } from "react";
import { api } from "../api/api.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const response = await api.sendContact(form);
      setStatus({ type: response.warning ? "warning" : "success", text: response.warning || t.common.success });
      setForm(initialForm);
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="glass rounded-2xl p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          {t.common.name}
          <input name="name" value={form.name} onChange={updateField} required className="admin-input" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          {t.common.email}
          <input name="email" type="email" value={form.email} onChange={updateField} required className="admin-input" />
        </label>
      </div>
      <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-200">
        {t.common.subject}
        <input name="subject" value={form.subject} onChange={updateField} required className="admin-input" />
      </label>
      <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-200">
        {t.common.message}
        <textarea
          name="message"
          value={form.message}
          onChange={updateField}
          required
          rows="6"
          className="admin-input resize-none"
        />
      </label>
      {status && (
        <div
          className={`mt-4 rounded-md border px-4 py-3 text-sm font-semibold ${
            status.type === "success"
              ? "border-mint/40 bg-mint/10 text-mint"
              : status.type === "warning"
                ? "border-cyber/40 bg-cyber/10 text-cyber"
                : "border-coral/40 bg-coral/10 text-coral"
          }`}
        >
          {status.text}
        </div>
      )}
      <button
        type="submit"
        disabled={loading}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-cyber px-5 py-3 text-sm font-bold text-ink transition hover:bg-white disabled:opacity-60"
      >
        <Send size={17} />
        {loading ? t.common.sending : t.common.send}
      </button>
    </form>
  );
}
