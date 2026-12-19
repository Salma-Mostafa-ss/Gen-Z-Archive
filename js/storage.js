function getCurrentUser() {
  try {
    const raw = localStorage.getItem("currentUser");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function getUserScopeId() {
  const user = getCurrentUser();
  const id = (user && (user.email || user.id || user.username || user.name)) || "guest";
  return String(id).trim().toLowerCase().replace(/[^a-z0-9._-]/g, "_");
}

function scopedKey(baseKey) {
  return `genz_${getUserScopeId()}_${baseKey}`;
}