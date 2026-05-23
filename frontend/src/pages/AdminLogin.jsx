import { LockKeyhole } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api.js";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: "admin", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .checkAuth()
      .then(() => navigate("/admin/dashboard", { replace: true }))
      .catch(() => {});
  }, [navigate]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.login(form);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <div className="glass w-full max-w-md rounded-2xl p-6">
        <Link to="/" className="text-sm font-bold text-cyber hover:text-white">
          Retour au portfolio
        </Link>
        <div className="mt-6 grid h-14 w-14 place-items-center rounded-xl bg-cyber/[0.15] text-cyber">
          <LockKeyhole size={28} />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-white">Admin Portfolio</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Connectez-vous pour modifier le profil, les projets, les competences, le CV et les messages.
        </p>

        <form onSubmit={submit} className="mt-6 grid gap-4">
          <label className="admin-label">
            Username ou email
            <input
              className="admin-input"
              value={form.identifier}
              onChange={(event) => setForm((current) => ({ ...current, identifier: event.target.value }))}
              required
            />
          </label>
          <label className="admin-label">
            Mot de passe
            <input
              className="admin-input"
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
            />
          </label>
          {error && (
            <div className="rounded-md border border-coral/[0.35] bg-coral/10 px-4 py-3 text-sm font-semibold text-coral">
              {error}
            </div>
          )}
          <button
            disabled={loading}
            className="rounded-md bg-cyber px-4 py-3 font-bold text-ink transition hover:bg-white disabled:opacity-60"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </main>
  );
}
