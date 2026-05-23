import { Edit3, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

const empty = {
  id: "",
  degree_fr: "",
  degree_en: "",
  school: "",
  city: "",
  period: "",
  description_fr: "",
  description_en: "",
  is_visible: 1,
};

export default function EducationManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("");
  const load = async () => setItems((await api.adminList("education")).data || []);

  useEffect(() => {
    load().catch((error) => setStatus(error.message));
  }, []);

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const save = async (event) => {
    event.preventDefault();
    await api.adminSave("education", { ...form, action: form.id ? "update" : "create" }).catch((error) => setStatus(error.message));
    setForm(empty);
    setStatus("Formation enregistree.");
    await load();
  };

  const remove = async (id) => {
    if (!confirm("Supprimer cette formation ?")) return;
    await api.adminSave("education", { action: "delete", id }).catch((error) => setStatus(error.message));
    await load();
  };

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Formation</h1>
        <p className="mt-2 text-slate-400">Ajoutez ou modifiez les parcours academiques.</p>
      </div>
      <form onSubmit={save} className="admin-card grid gap-4 md:grid-cols-2">
        <Field label="Diplome FR" value={form.degree_fr} onChange={(value) => set("degree_fr", value)} />
        <Field label="Diplome EN" value={form.degree_en} onChange={(value) => set("degree_en", value)} />
        <Field label="Ecole" value={form.school} onChange={(value) => set("school", value)} />
        <Field label="Ville" value={form.city} onChange={(value) => set("city", value)} />
        <Field label="Periode" value={form.period} onChange={(value) => set("period", value)} />
        <label className="admin-label">
          Visibilite
          <select className="admin-input" value={form.is_visible} onChange={(event) => set("is_visible", event.target.value)}>
            <option value="1">Visible</option>
            <option value="0">Masque</option>
          </select>
        </label>
        <Field textarea label="Description FR" value={form.description_fr} onChange={(value) => set("description_fr", value)} />
        <Field textarea label="Description EN" value={form.description_en} onChange={(value) => set("description_en", value)} />
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-cyber px-4 py-3 font-bold text-ink hover:bg-white md:col-span-2">
          {form.id ? <Save size={17} /> : <Plus size={17} />}
          {form.id ? "Sauver" : "Ajouter"}
        </button>
      </form>
      <div className="grid gap-3">
        {items.map((item) => (
          <Row key={item.id} item={item} onEdit={() => setForm(item)} onDelete={() => remove(item.id)} />
        ))}
      </div>
      {status && <Status>{status}</Status>}
    </div>
  );
}

function Field({ label, value, onChange, textarea = false }) {
  return (
    <label className={`admin-label ${textarea ? "md:col-span-2" : ""}`}>
      {label}
      {textarea ? (
        <textarea rows="4" className="admin-input resize-none" value={value || ""} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input className="admin-input" value={value || ""} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function Row({ item, onEdit, onDelete }) {
  return (
    <div className="admin-card flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 className="font-display text-lg font-bold text-white">{item.degree_fr}</h3>
        <p className="text-sm text-slate-400">
          {item.school} - {item.period}
        </p>
      </div>
      <div className="flex gap-2">
        <button onClick={onEdit} className="rounded-md border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/10">
          <Edit3 size={16} />
        </button>
        <button onClick={onDelete} className="rounded-md border border-coral/30 px-3 py-2 text-sm font-bold text-coral hover:bg-coral/10">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

function Status({ children }) {
  return <div className="rounded-md border border-cyber/30 bg-cyber/10 px-4 py-3 text-sm font-bold text-cyber">{children}</div>;
}
