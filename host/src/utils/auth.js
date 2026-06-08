const AUTH_TOKEN_KEY = "crm_token";
const AUTH_USER_KEY = "crm_user";

const validCredentials = {
  email: "admin@crm.com",
  password: "admin123",
  user: {
    name: "Sai Kumar",
    role: "Sales Manager",
    email: "admin@crm.com",
    avatar: "SK",
  },
};

export function login({ email, password }) {
  if (email === validCredentials.email && password === validCredentials.password) {
    localStorage.setItem(AUTH_TOKEN_KEY, "enterprise-crm-session");
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(validCredentials.user));
    return { success: true, user: validCredentials.user };
  }

  return { success: false, error: "Invalid credentials. Use admin@crm.com / admin123" };
}

export function logout() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(AUTH_TOKEN_KEY));
}

export function getUser() {
  const stored = localStorage.getItem(AUTH_USER_KEY);
  try {
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}
