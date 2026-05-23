import { MailOpen, MailX, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

export default function MessageManager() {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState("");
  const load = async () => setMessages((await api.getMessages()).data || []);

  useEffect(() => {
    load().catch((error) => setStatus(error.message));
  }, []);

  const mark = async (message) => {
    await api.updateMessage({ action: "mark", id: message.id, is_read: Number(message.is_read) ? 0 : 1 }).catch((error) => setStatus(error.message));
    await load();
  };

  const remove = async (id) => {
    if (!confirm("Supprimer ce message ?")) return;
    await api.updateMessage({ action: "delete", id }).catch((error) => setStatus(error.message));
    await load();
  };

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Messages</h1>
        <p className="mt-2 text-slate-400">Messages recus depuis le formulaire de contact.</p>
      </div>

      <div className="grid gap-4">
        {messages.length === 0 && <div className="admin-card text-slate-400">Aucun message pour le moment.</div>}
        {messages.map((message) => (
          <article key={message.id} className={`admin-card ${Number(message.is_read) ? "opacity-75" : "border-cyber/[0.35]"}`}>
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-bold text-white">{message.subject}</h3>
                  {!Number(message.is_read) && <span className="rounded bg-cyber px-2 py-1 text-xs font-bold text-ink">Non lu</span>}
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  {message.name} - {message.email} - {message.created_at}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => mark(message)} className="rounded-md border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/10">
                  {Number(message.is_read) ? <MailX size={16} /> : <MailOpen size={16} />}
                </button>
                <button onClick={() => remove(message.id)} className="rounded-md border border-coral/30 px-3 py-2 text-sm font-bold text-coral hover:bg-coral/10">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-300">{message.message}</p>
          </article>
        ))}
      </div>

      {status && <div className="rounded-md border border-cyber/30 bg-cyber/10 px-4 py-3 text-sm font-bold text-cyber">{status}</div>}
    </div>
  );
}
