import { Download, FileUp } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

export default function CvManager() {
  const [profile, setProfile] = useState(null);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const loadProfile = async () => {
    const response = await api.getProfile();
    setProfile(response.data);
  };

  useEffect(() => {
    loadProfile().catch((error) => setStatus(error.message));
  }, []);

  const upload = async (event) => {
    event.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append("cv", file);
    try {
      await api.uploadCv(formData);
      setFile(null);
      setStatus("CV mis a jour.");
      await loadProfile();
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">CV</h1>
        <p className="mt-2 text-slate-400">Remplacez le PDF telechargeable depuis la vitrine.</p>
      </div>

      <form onSubmit={upload} className="admin-card max-w-2xl">
        <p className="text-sm text-slate-400">Fichier actuel</p>
        <div className="mt-2 rounded-lg border border-white/10 bg-white/5 p-4 text-slate-200">
          {profile?.cv_file || "Aucun CV configure"}
        </div>
        {profile?.cv_url && (
          <a
            href={profile.cv_url}
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/10"
            target="_blank"
            rel="noreferrer"
          >
            <Download size={17} />
            Telecharger le CV actuel
          </a>
        )}
        <label className="admin-label mt-5">
          Nouveau PDF
          <input type="file" accept="application/pdf" className="admin-input" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        </label>
        <button className="mt-5 inline-flex items-center gap-2 rounded-md bg-cyber px-4 py-3 font-bold text-ink hover:bg-white">
          <FileUp size={17} />
          Uploader le CV
        </button>
      </form>

      {status && <div className="rounded-md border border-cyber/30 bg-cyber/10 px-4 py-3 text-sm font-bold text-cyber">{status}</div>}
    </div>
  );
}
