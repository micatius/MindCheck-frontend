const TOKEN_KEY = "mindcheck_token";

export type LoginResponse = {
  accessToken: string;
};

type JwtPayload = {
  sub?: string;
  role?: string | string[];
  roles?: string[];
  authorities?: string[];
};

export async function login(username: string, password: string): Promise<string> {
  const response = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed.");
  }

  const data: LoginResponse = await response.json();
  const token = data.accessToken;

  if (!token) {
    throw new Error("Login response did not include a token.");
  }

  localStorage.setItem(TOKEN_KEY, token);

  return token;
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function decodeJwtPayload(token: string): JwtPayload | null {
  try {
    const payload = token.split(".")[1];

    if (!payload) {
      return null;
    }

    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join(""),
    );

    return JSON.parse(jsonPayload) as JwtPayload;
  } catch {
    return null;
  }
}

export function getRolesFromToken(token: string | null = getToken()) {
  if (!token) {
    return [];
  }

  const payload = decodeJwtPayload(token);

  if (!payload) {
    return [];
  }

  if (Array.isArray(payload.roles)) {
    return payload.roles;
  }

  if (Array.isArray(payload.authorities)) {
    return payload.authorities;
  }

  if (Array.isArray(payload.role)) {
    return payload.role;
  }

  if (payload.role) {
    return [payload.role];
  }

  return [];
}

export function getUserFromToken(token: string | null = getToken()) {
  if (!token) {
    return null;
  }

  return decodeJwtPayload(token)?.sub ?? null;
}
