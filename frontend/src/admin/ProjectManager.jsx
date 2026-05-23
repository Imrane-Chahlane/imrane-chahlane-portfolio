import { Edit3, Eye, EyeOff, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

const emptyProject = {
  id: "",
  title_fr: "",
  title_en: "",
  type_fr: "",
  type_en: "",
  category: "",
  description_fr: "",
  description_en: "",
  role_fr: "",
  role_en: "",
  result_fr: "",
  result_en: "",
  technologies: "",
  github_url: "",
  demo_url: "",
  is_visible: 1,
};

export default function ProjectManager() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("");

  const load = async () => {
    const response = await api.adminList("projects");
    setProjects(response.data || []);
  };

  useEffect(() => {
    load().catch((error) => setStatus(error.message));
  }, []);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const edit = (project) => {
    setForm({ ...emptyProject, ...project, technologies: Array.isArray(project.technologies) ? project.technologies.join(", ") : project.technologies || "" });
    setImage(null);
  };

  const save = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("action", form.id ? "update" : "create");
    Object.entries(form).forEach(([key, value]) => formData.append(key, value ?? ""));
    if (image) formData.append("image", image);

    try {
      await api.adminSaveForm("projects", formData);
      setForm(emptyProject);
      setImage(null);
      setStatus("Projet enregistre.");
      await load();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Supprimer ce projet ?")) return;
    await api.adminSave("projects", { action: "delete", id }).catch((error) => setStatus(error.message));
    await load();
  };

  const toggle = async (project) => {
    await api.adminSave("projects", { action: "toggle", id: project.id, is_visible: Number(project.is_visible) ? 0 : 1 }).catch((error) =>
      setStatus(error.message)
    );
    await load();
  };

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Projets</h1>
          <p className="mt-2 text-slate-400">Ajoutez, modifiez, masquez ou supprimez les projets affiches.</p>
        </div>
        <button
          type="button"
          onClick={() => setForm(emptyProject)}
          className="inline-flex items-center gap-2 rounded-md border border-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/10"
        >
          <Plus size={16} />
          Nouveau projet
        </button>
      </div>

      <form onSubmit={save} className="admin-card grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Titre FR" value={form.title_fr} onChange={(value) => update("title_fr", value)} />
          <Field label="Titre EN" value={form.title_en} onChange={(value) => update("title_en", value)} />
          <Field label="Type FR" value={form.type_fr} onChange={(value) => update("type_fr", value)} />
          <Field label="Type EN" value={form.type_en} onChange={(value) => update("type_en", value)} />
          <Field label="Categorie" value={form.category} onChange={(value) => update("category", value)} />
          <Field label="Technologies separees par virgules" value={form.technologies} onChange={(value) => update("technologies", value)} />
          <Field label="GitHub URL" value={form.github_url} onChange={(value) => update("github_url", value)} />
          <Field label="Demo URL" value={form.demo_url} onChange={(value) => update("demo_url", value)} />
          <Field label="Description FR" textarea value={form.description_fr} onChange={(value) => update("description_fr", value)} />
          <Field label="Description EN" textarea value={form.description_en} onChange={(value) => update("description_en", value)} />
          <Field label="Role FR" textarea value={form.role_fr} onChange={(value) => update("role_fr", value)} />
          <Field label="Role EN" textarea value={form.role_en} onChange={(value) => update("role_en", value)} />
          <Field label="Resultat FR" textarea value={form.result_fr} onChange={(value) => update("result_fr", value)} />
          <Field label="Result EN" textarea value={form.result_en} onChange={(value) => update("result_en", value)} />
          <label className="admin-label">
            Image du projet
            <input type="file" accept="image/jpeg,image/png,image/webp" className="admin-input" onChange={(event) => setImage(event.target.files?.[0] || null)} />
          </label>
          <label className="admin-label">
            Visibilite
            <select className="admin-input" value={form.is_visible} onChange={(event) => update("is_visible", event.target.value)}>
              <option value="1">Visible</option>
              <option value="0">Masque</option>
            </select>
          </label>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-cyber px-4 py-3 font-bold text-ink hover:bg-white">
          <Save size={17} />
          {form.id ? "Mettre a jour le projet" : "Ajouter le projet"}
        </button>
      </form>

      <div className="grid gap-4">
        {projects.map((project) => (
          <div key={project.id} className="admin-card flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-white">{project.title_fr}</h3>
              <p className="text-sm text-slate-400">{project.category}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => edit(project)} className="rounded-md border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/10">
                <Edit3 size={16} />
              </button>
              <button onClick={() => toggle(project)} className="rounded-md border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/10">
                {Number(project.is_visible) ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
              <button onClick={() => remove(project.id)} className="rounded-md border border-coral/30 px-3 py-2 text-sm font-bold text-coral hover:bg-coral/10">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {status && <div className="rounded-md border border-cyber/30 bg-cyber/10 px-4 py-3 text-sm font-bold text-cyber">{status}</div>}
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
