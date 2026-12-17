export function getUserName(user) {
  const name = typeof user?.name === "string" ? user.name.trim() : "";
  if (name) return name;

  const email = getEmail(user);
  if (email) return email.split("@")[0];

  return "Admin Toko";
}

export function getEmail(user) {
  return typeof user?.email === "string" ? user.email.trim() : "";
}

export function getUserInitial(user) {
  const label = getUserName(user).trim();
  return label ? label.charAt(0).toUpperCase() : "A";
}
