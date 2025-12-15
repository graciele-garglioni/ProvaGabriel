// src/lib/auth.ts
export function login(user: string, pass: string): boolean {
  const fakeUser = "admin";
  const fakePass = "123456";

  if (user === fakeUser && pass === fakePass) {
    localStorage.setItem("auth", "true");
    return true;
  }

  return false;
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("auth") === "true";
}

export function logout() {
  localStorage.removeItem("auth");
}
