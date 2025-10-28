// utils/auth.js

// Create or save a session token
export const createSession = (user) => {
  const token = `session_${Date.now()}`;
  localStorage.setItem("ticketapp_session", token);
  localStorage.setItem("ticketapp_user", JSON.stringify(user));
  return token;
};

// Check if a session exists
export const isAuthenticated = () => {
  return !!localStorage.getItem("ticketapp_session");
};

// Logout user and clear session
export const logoutUser = () => {
  localStorage.removeItem("ticketapp_session");
  localStorage.removeItem("ticketapp_user");
  window.location.href = "/auth/login";
};

// Get current user
export const getCurrentUser = () => {
  const user = localStorage.getItem("ticketapp_user");
  return user ? JSON.parse(user) : null;
};

export const login = (user) => {
  return createSession(user);
};