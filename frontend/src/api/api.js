export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  let payload = {};

  try {
    payload = text ? JSON.parse(text) : {};
  } catch {
    payload = { success: false, message: text || "Invalid JSON response" };
  }

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "API request failed");
  }

  return payload;
}

export const api = {
  getProfile: () => request("/public/get_profile.php"),
  getProjects: () => request("/public/get_projects.php"),
  getSkills: () => request("/public/get_skills.php"),
  getEducation: () => request("/public/get_education.php"),
  getCertifications: () => request("/public/get_certifications.php"),
  getLanguages: () => request("/public/get_languages.php"),
  sendContact: (payload) =>
    request("/public/contact.php", { method: "POST", body: JSON.stringify(payload) }),

  login: (payload) =>
    request("/admin/login.php", { method: "POST", body: JSON.stringify(payload) }),
  logout: () => request("/admin/logout.php", { method: "POST", body: JSON.stringify({}) }),
  checkAuth: () => request("/admin/check_auth.php"),
  updateProfile: (payload) =>
    request("/admin/update_profile.php", { method: "POST", body: JSON.stringify(payload) }),
  uploadPhoto: (formData) =>
    request("/admin/upload_photo.php", { method: "POST", body: formData }),
  deletePhoto: () =>
    request("/admin/upload_photo.php", { method: "POST", body: JSON.stringify({ action: "delete" }) }),
  uploadCv: (formData) => request("/admin/upload_cv.php", { method: "POST", body: formData }),

  adminList: (entity) => request(`/admin/${entity}_crud.php`),
  adminSave: (entity, payload) =>
    request(`/admin/${entity}_crud.php`, { method: "POST", body: JSON.stringify(payload) }),
  adminSaveForm: (entity, formData) =>
    request(`/admin/${entity}_crud.php`, { method: "POST", body: formData }),
  getMessages: () => request("/admin/messages.php"),
  updateMessage: (payload) =>
    request("/admin/messages.php", { method: "POST", body: JSON.stringify(payload) }),
};
