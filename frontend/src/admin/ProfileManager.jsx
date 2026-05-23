import { ImagePlus, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

const fields = [
  ["full_name", "Nom complet"],
  ["title_fr", "Titre FR"],
  ["title_en", "Titre EN"],
  ["description_fr", "Description FR", "textarea"],
  ["description_en", "Description EN", "textarea"],
  ["city", "Ville"],
  ["country", "Pays"],
  ["email", "Email"],
  ["phone", "Telephone"],
  ["github_url", "GitHub URL"],
  ["linkedin_url", "LinkedIn URL"],
];

export default function ProfileManager() {
  const [profile, setProfile] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [status, setStatus] = useState("");

  const loadProfile = async () => {
    const response = await api.getProfile();
    setProfile(response.data);
  };

  useEffect(() => {
    loadProfile().catch((error) => setStatus(error.message));
  }, []);

  const updateField = (key, value) => {
    setProfile((current) => ({ ...current, [key]: value }));
  };

  const save = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      await api.updateProfile(profile);
      setStatus("Profil mis a jour.");
      await loadProfile();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const uploadPhoto = async (event) => {
    event.preventDefault();
    if (!photo) return;
    const formData = new FormData();
    formData.append("photo", photo);
    try {
      await api.uploadPhoto(formData);
      setPhoto(null);
      setStatus("Photo mise a jour.");
      await loadProfile();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const deletePhoto = async () => {
    if (!confirm("Supprimer la photo actuelle ?")) return;
    try {
      await api.deletePhoto();
      setStatus("Photo supprimee.");
      await loadProfile();
    } catch (error) {
      setStatus(error.message);
    }
  };

  if (!profile) return <AdminTitle title="Profil" subtitle="Chargement..." />;

  return (
    <div className="grid gap-6">
      <AdminTitle title="Profil" subtitle="Modifiez les informations principales visibles dans la vitrine." />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <form onSubmit={save} className="admin-card grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map(([key, label, type]) => (
              <label key={key} className={`admin-label ${type === "textarea" ? "md:col-span-2" : ""}`}>
                {label}
                {type === "textarea" ? (
                  <textarea
                    rows="4"
                    className="admin-input resize-none"
                    value={profile[key] || ""}
                    onChange={(event) => updateField(key, event.target.value)}
                  />
                ) : (
                  <input
                    className="admin-input"
                    value={profile[key] || ""}
                    onChange={(event) => updateField(key, event.target.value)}
                  />
                )}
              </label>
            ))}
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-cyber px-4 py-3 font-bold text-ink hover:bg-white">
            <Save size={17} />
            Enregistrer le profil
          </button>
        </form>

        <form onSubmit={uploadPhoto} className="admin-card h-max">
          <h3 className="font-display text-xl font-bold text-white">Photo de profil</h3>
          <div className="mt-4 aspect-square overflow-hidden rounded-xl border border-white/10 bg-slate-950">
            {profile.profile_photo_url ? (
              <img src={profile.profile_photo_url} alt={profile.full_name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center text-slate-500">Aucune photo</div>
            )}
          </div>
          <label className="admin-label mt-4">
            Nouvelle image JPG, PNG ou WEBP
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="admin-input"
              onChange={(event) => setPhoto(event.target.files?.[0] || null)}
            />
          </label>
          <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-cyber px-4 py-3 font-bold text-ink hover:bg-white">
            <ImagePlus size={17} />
            Uploader la photo
          </button>
          <button
            type="button"
            onClick={deletePhoto}
            className="mt-3 inline-flex w-full items-center justify-center rounded-md border border-white/10 px-4 py-3 text-sm font-bold text-slate-200 hover:bg-white/10"
          >
            Supprimer la photo
          </button>
        </form>
      </div>

      {status && <Status>{status}</Status>}
    </div>
  );
}

function AdminTitle({ title, subtitle }) {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">{title}</h1>
      <p className="mt-2 text-slate-400">{subtitle}</p>
    </div>
  );
}

function Status({ children }) {
  return <div className="rounded-md border border-cyber/30 bg-cyber/10 px-4 py-3 text-sm font-bold text-cyber">{children}</div>;
}
