import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api.js";
import AdminLayout from "../admin/AdminLayout.jsx";
import CertificationManager from "../admin/CertificationManager.jsx";
import CvManager from "../admin/CvManager.jsx";
import EducationManager from "../admin/EducationManager.jsx";
import LanguageManager from "../admin/LanguageManager.jsx";
import MessageManager from "../admin/MessageManager.jsx";
import ProfileManager from "../admin/ProfileManager.jsx";
import ProjectManager from "../admin/ProjectManager.jsx";
import SkillManager from "../admin/SkillManager.jsx";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState("profile");
  const [authChecked, setAuthChecked] = useState(false);
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    api
      .checkAuth()
      .then((response) => {
        setAdmin(response.user);
        setAuthChecked(true);
      })
      .catch(() => navigate("/admin/login", { replace: true }));
  }, [navigate]);

  const sections = useMemo(
    () => ({
      profile: <ProfileManager />,
      cv: <CvManager />,
      projects: <ProjectManager />,
      skills: <SkillManager />,
      languages: <LanguageManager />,
      certifications: <CertificationManager />,
      education: <EducationManager />,
      messages: <MessageManager />,
    }),
    []
  );

  const logout = async () => {
    await api.logout().catch(() => {});
    navigate("/admin/login", { replace: true });
  };

  if (!authChecked) {
    return <div className="grid min-h-screen place-items-center text-slate-300">Chargement du dashboard...</div>;
  }

  return (
    <AdminLayout active={active} setActive={setActive} admin={admin} onLogout={logout}>
      {sections[active]}
    </AdminLayout>
  );
}
