import { Edit3, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

const empty = {
  id: "",
  name_fr: "",
  name_en: "",
  level_fr: "",
  level_en: "",
  percentage: 50,
  is_visible: 1,
};

export default function LanguageManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("");
  const load = async () => setItems((await api.adminList("languages")).data || []);

  useEffect(() => {
    load().catch((error) => setStatus(error.message));
  }, []);

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const save = async (event) => {
    event.preventDefault();
    await api.adminSave("languages", { ...form, action: form.id ? "update" : "create" }).catch((error) => setStatus(error.message));
    setForm(empty);
    setStatus("Langue enregistree.");
    await load();
  };

  const remove = async (id) => {
    if (!confirm("Supprimer cette langue ?")) return;
    await api.adminSave("languages", { action: "delete", id }).catch((error) => setStatus(error.message));
    await load();
  };

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Langues</h1>
        <p className="mt-2 text-slate-400">Modifiez les niveaux affiches dans la section langues.</p>
      </div>
      <form onSubmit={save} className="admin-card grid gap-4 md:grid-cols-3">
        <Field label="Nom FR" value={form.name_fr} onChange={(value) => set("name_fr", value)} />
        <Field label="Nom EN" value={form.name_en} onChange={(value) => set("name_en", value)} />
        <Field label="Pourcentage" type="number" value={form.percentage} onChange={(value) => set("percentage", value)} />
        <Field label="Niveau FR" value={form.level_fr} onChange={(value) => set("level_fr", value)} />
        <Field label="Niveau EN" value={form.level_en} onChange={(value) => set("level_en", value)} />
        <label className="admin-label">
          Visibilite
          <select className="admin-input" value={form.is_visible} onChange={(event) => set("is_visible", event.target.value)}>
            <option value="1">Visible</option>
            <option value="0">Masque</option>
          </select>
        </label>
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-cyber px-4 py-3 font-bold text-ink hover:bg-white md:col-span-3">
          {form.id ? <Save size={17} /> : <Plus size={17} />}
          {form.id ? "Sauver" : "Ajouter"}
        </button>
      </form>
      <div className="grid gap-3">
        {items.map((item) => (
          <Row key={item.id} title={`${item.name_fr} / ${item.name_en}`} meta={`${item.level_fr} - ${item.percentage}%`} onEdit={() => setForm(item)} onDelete={() => remove(item.id)} />
        ))}
      </div>
      {status && <Status>{status}</Status>}
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }) {
  return (
    <label className="admin-label">
      {label}
      <input className="admin-input" type={type} value={value || ""} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Row({ title, meta, onEdit, onDelete }) {
  return (
    <div className="admin-card flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
        <p className="text-sm text-slate-400">{meta}</p>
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
