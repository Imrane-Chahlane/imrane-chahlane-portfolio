import { Edit3, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

const categories = [
  "Programming Languages",
  "AI / Data Science",
  "Backend / Web",
  "Databases",
  "Tools",
  "DevOps / Deployment",
  "Game Development",
];

const empty = { id: "", name: "", category: categories[0], level: 50, is_visible: 1 };

export default function SkillManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("");

  const load = async () => setItems((await api.adminList("skills")).data || []);

  useEffect(() => {
    load().catch((error) => setStatus(error.message));
  }, []);

  const save = async (event) => {
    event.preventDefault();
    await api.adminSave("skills", { ...form, action: form.id ? "update" : "create" }).catch((error) => setStatus(error.message));
    setForm(empty);
    setStatus("Competence enregistree.");
    await load();
  };

  const remove = async (id) => {
    if (!confirm("Supprimer cette competence ?")) return;
    await api.adminSave("skills", { action: "delete", id }).catch((error) => setStatus(error.message));
    await load();
  };

  return (
    <CrudShell title="Competences" subtitle="Chaque competence possede une categorie, un niveau et une visibilite.">
      <form onSubmit={save} className="admin-card grid gap-4 md:grid-cols-5 md:items-end">
        <Text label="Nom" value={form.name} onChange={(value) => setForm((current) => ({ ...current, name: value }))} />
        <label className="admin-label">
          Categorie
          <select className="admin-input" value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <Text label="Niveau %" type="number" value={form.level} onChange={(value) => setForm((current) => ({ ...current, level: value }))} />
        <Visibility value={form.is_visible} onChange={(value) => setForm((current) => ({ ...current, is_visible: value }))} />
        <SaveButton editing={!!form.id} />
      </form>
      <Table items={items} columns={["name", "category", "level"]} onEdit={setForm} onDelete={remove} />
      {status && <Status>{status}</Status>}
    </CrudShell>
  );
}

function CrudShell({ title, subtitle, children }) {
  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">{title}</h1>
          <p className="mt-2 text-slate-400">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function Text({ label, value, onChange, type = "text" }) {
  return (
    <label className="admin-label">
      {label}
      <input type={type} className="admin-input" value={value || ""} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Visibility({ value, onChange }) {
  return (
    <label className="admin-label">
      Visibilite
      <select className="admin-input" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="1">Visible</option>
        <option value="0">Masque</option>
      </select>
    </label>
  );
}

function SaveButton({ editing }) {
  return (
    <button className="inline-flex items-center justify-center gap-2 rounded-md bg-cyber px-4 py-3 font-bold text-ink hover:bg-white">
      {editing ? <Save size={17} /> : <Plus size={17} />}
      {editing ? "Sauver" : "Ajouter"}
    </button>
  );
}

function Table({ items, columns, onEdit, onDelete }) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <div key={item.id} className="admin-card grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
          <div className="grid gap-1 text-sm text-slate-300 md:grid-cols-3">
            {columns.map((column) => (
              <span key={column}>
                <b className="text-white">{column}:</b> {item[column]}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => onEdit(item)} className="rounded-md border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/10">
              <Edit3 size={16} />
            </button>
            <button onClick={() => onDelete(item.id)} className="rounded-md border border-coral/30 px-3 py-2 text-sm font-bold text-coral hover:bg-coral/10">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function Status({ children }) {
  return <div className="rounded-md border border-cyber/30 bg-cyber/10 px-4 py-3 text-sm font-bold text-cyber">{children}</div>;
}
