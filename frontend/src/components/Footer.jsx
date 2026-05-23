import { Github, Linkedin } from "lucide-react";

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-shell flex flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Imrane Chahlane. Portfolio dynamique.</p>
        <div className="flex items-center gap-3">
          {profile.github_url && (
            <a href={profile.github_url} target="_blank" rel="noreferrer" className="hover:text-cyber" aria-label="GitHub">
              <Github size={18} />
            </a>
          )}
          {profile.linkedin_url && (
            <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="hover:text-cyber" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
