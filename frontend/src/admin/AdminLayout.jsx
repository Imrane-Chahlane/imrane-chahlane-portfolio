import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  FileText,
  Languages,
  LogOut,
  MessageSquare,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  { id: "profile", label: "Profil", icon: UserRound },
  { id: "cv", label: "CV", icon: FileText },
  { id: "projects", label: "Projets", icon: BriefcaseBusiness },
  { id: "skills", label: "Competences", icon: SlidersHorizontal },
  { id: "languages", label: "Langues", icon: Languages },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "education", label: "Formation", icon: BookOpen },
  { id: "messages", label: "Messages", icon: MessageSquare },
];

export default function AdminLayout({ active, setActive, admin, onLogout, children }) {
  return (
    <div className="min-h-screen bg-ink text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/10 bg-slate-950/[0.85] p-5 backdrop-blur-xl lg:block">
        <Link to="/" className="font-display text-xl font-bold text-white">
          Imrane Admin<span className="text-cyber">.</span>
        </Link>
        <p className="mt-2 text-sm text-slate-400">{admin?.email}</p>

        <nav className="mt-8 grid gap-2">
          {items.map((item) => (
            <NavButton key={item.id} item={item} active={active === item.id} onClick={() => setActive(item.id)} />
          ))}
        </nav>

        <button
          type="button"
          onClick={onLogout}
          className="absolute bottom-5 left-5 right-5 inline-flex items-center justify-center gap-2 rounded-md border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut size={17} />
          Deconnexion
        </button>
      </aside>

      <div className="border-b border-white/10 bg-slate-950/[0.85] p-4 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="font-display text-lg font-bold text-white">
            Imrane Admin<span className="text-cyber">.</span>
          </Link>
          <button type="button" onClick={onLogout} className="rounded-md border border-white/10 px-3 py-2 text-sm font-bold">
            Quitter
          </button>
        </div>
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={`shrink-0 rounded-md px-3 py-2 text-sm font-bold ${
                active === item.id ? "bg-cyber text-ink" : "bg-white/10 text-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <main className="p-4 lg:ml-72 lg:p-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}

function NavButton({ item, active, onClick }) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-bold transition ${
        active ? "bg-cyber text-ink" : "text-slate-300 hover:bg-white/10 hover:text-white"
      }`}
    >
      <Icon size={18} />
      {item.label}
    </button>
  );
}
