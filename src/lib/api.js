import { clearSession, getSession, setSession } from "./session.js";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "https://laundry-backend-tan.vercel.app"
).replace(/\/+$/, "");

const EXPIRY_SKEW_SECONDS = 30;
const DEFAULT_NETWORK_ERROR =
  "Tidak dapat terhubung ke server. Periksa koneksi internet Anda lalu coba lagi.";

export class ApiError extends Error {
  constructor(message, status = 0, errors = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export function translateAuthMessage(message) {
  const text = typeof message === "string" ? message.trim() : "";
  if (!text) return "Terjadi kesalahan. Silakan coba lagi.";

  if (/invalid login credentials/i.test(text)) return "Email atau password salah.";
  if (/email not confirmed/i.test(text)) {
    return "Email belum dikonfirmasi. Cek inbox email Anda terlebih dahulu.";
  }
  if (/already registered|already been registered|user already exists/i.test(text)) {
    return "Email sudah terdaftar. Silakan masuk.";
  }
  if (/unable to validate email address|invalid email/i.test(text)) {
    return "Format email tidak valid.";
  }
  if (/password should be at least|password must be at least/i.test(text)) {
    return "Password harus 8-72 karakter.";
  }
  if (/rate limit|too many requests|email rate limit/i.test(text)) {
    return "Terlalu banyak percobaan. Coba lagi beberapa saat lagi.";
  }
  if (/signups not allowed/i.test(text)) {
    return "Pendaftaran akun baru sedang dinonaktifkan.";
  }
  return text;
}

function toSessionFromPayload(data) {
  if (!data || typeof data.access_token !== "string") return null;
  return {
    user: data.user ?? null,
    accessToken: data.access_token,
    refreshToken: typeof data.refresh_token === "string" ? data.refresh_token : "",
    expiresAt: Number.isFinite(data.expires_at) ? data.expires_at : null,
  };
}

async function parseResponseBody(response) {
  if (response.status === 204) return null;
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function sendRequest(path, { method, body, token }) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  try {
    return await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(DEFAULT_NETWORK_ERROR, 0);
  }
}

let refreshPromise = null;

function isExpiring(session) {
  if (!session?.refreshToken || !Number.isFinite(session.expiresAt)) return false;
  return session.expiresAt <= Math.floor(Date.now() / 1000) + EXPIRY_SKEW_SECONDS;
}

function refreshTokens() {
  if (refreshPromise) return refreshPromise;
  const refreshTokenUsed = getSession()?.refreshToken;

  const clearSessionIfStillCurrent = () => {
    if (getSession()?.refreshToken === refreshTokenUsed) {
      clearSession();
    }
  };

  refreshPromise = (async () => {
    if (!refreshTokenUsed) {
      throw new ApiError("Sesi berakhir. Silakan masuk kembali.", 401);
    }

    const response = await sendRequest("/api/auth/refresh", {
      method: "POST",
      body: { refresh_token: refreshTokenUsed },
    });
    const payload = await parseResponseBody(response);

    if (!response.ok) {
      throw new ApiError(
        translateAuthMessage(payload?.message) ||
          "Sesi berakhir. Silakan masuk kembali.",
        response.status || 401,
      );
    }

    const nextSession = toSessionFromPayload(payload?.data);
    if (!nextSession) {
      throw new ApiError("Sesi berakhir. Silakan masuk kembali.", 401);
    }

    // Abort if the user logged out or switched accounts while this request was in flight.
    if (getSession()?.refreshToken !== refreshTokenUsed) {
      throw new ApiError("Sesi berakhir. Silakan masuk kembali.", 401);
    }

    setSession(nextSession);
    return nextSession;
  })();

  refreshPromise
    .catch(() => {
      clearSessionIfStillCurrent();
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

export async function apiRequest(path, options = {}) {
  const { method = "GET", body, auth = true } = options;

  let token = null;
  if (auth) {
    const session = getSession();
    if (!session) throw new ApiError("Silakan masuk terlebih dahulu.", 401);

    if (isExpiring(session)) {
      try {
        token = (await refreshTokens()).accessToken;
      } catch (error) {
        throw error instanceof ApiError
          ? error
          : new ApiError("Sesi berakhir. Silakan masuk kembali.", 401);
      }
    } else {
      token = session.accessToken;
    }
  }

  let response = await sendRequest(path, { method, body, token });

  if (response.status === 401 && auth) {
    const session = getSession();
    if (session?.refreshToken) {
      try {
        const refreshed = await refreshTokens();
        response = await sendRequest(path, { method, body, token: refreshed.accessToken });
      } catch (error) {
        throw error instanceof ApiError
          ? error
          : new ApiError("Sesi berakhir. Silakan masuk kembali.", 401);
      }
    }

    if (response.status === 401) {
      clearSession();
      const payload = await parseResponseBody(response);
      throw new ApiError(
        (payload && typeof payload.message === "string" && payload.message) ||
          "Sesi berakhir. Silakan masuk kembali.",
        401,
      );
    }
  }

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && typeof payload.message === "string"
        ? payload.message
        : `Permintaan gagal (${response.status}).`;
    throw new ApiError(message, response.status, payload?.errors ?? null);
  }

  return payload;
}

export async function login({ email, password }) {
  try {
    const payload = await apiRequest("/api/auth/login", {
      method: "POST",
      auth: false,
      body: { email, password },
    });
    const session = toSessionFromPayload(payload?.data);
    if (!session) {
      throw new ApiError("Respons login tidak lengkap. Coba lagi.", 500);
    }
    setSession(session);
    return session;
  } catch (error) {
    if (error instanceof ApiError && error.status !== 0 && error.status !== 500) {
      throw new ApiError(translateAuthMessage(error.message), error.status, error.errors);
    }
    throw error;
  }
}

export async function register({ name, email, password }) {
  try {
    const payload = await apiRequest("/api/auth/register", {
      method: "POST",
      auth: false,
      body: { name, email, password },
    });
    const session = toSessionFromPayload(payload?.data);

    if (session) {
      setSession(session);
      return { requiresConfirmation: false, session, message: payload?.message || "" };
    }

    return {
      requiresConfirmation: true,
      session: null,
      message:
        payload?.message || "Akun dibuat. Cek email untuk konfirmasi sebelum login.",
    };
  } catch (error) {
    if (error instanceof ApiError && error.status !== 0 && error.status !== 500) {
      throw new ApiError(translateAuthMessage(error.message), error.status, error.errors);
    }
    throw error;
  }
}

export async function logout() {
  const session = getSession();
  clearSession();

  if (!session?.accessToken) return;
  try {
    await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${session.accessToken}` },
      keepalive: true,
    });
  } catch {
    // Token lokal sudah dihapus; kegagalan jaringan tidak menghalangi logout.
  }
}

export async function fetchOrders() {
  const payload = await apiRequest("/api/orders");
  return Array.isArray(payload?.data) ? payload.data : [];
}

export async function fetchExpenses() {
  const payload = await apiRequest("/api/expenses");
  return Array.isArray(payload?.data) ? payload.data : [];
}

export async function createOrder({ name, method, address, weight, serviceKey }) {
  const payload = await apiRequest("/api/orders", {
    method: "POST",
    body: { name, method, address, weight, serviceKey },
  });
  if (!payload?.data) throw new ApiError("Respons simpan pesanan tidak lengkap.", 500);
  return payload.data;
}

export async function createExpense({ name, amount, note }) {
  const payload = await apiRequest("/api/expenses", {
    method: "POST",
    body: { name, amount, note },
  });
  if (!payload?.data) throw new ApiError("Respons simpan pengeluaran tidak lengkap.", 500);
  return payload.data;
}

export async function updateOrderCollected(orderId, collected) {
  const payload = await apiRequest(`/api/orders/${encodeURIComponent(orderId)}`, {
    method: "PATCH",
    body: { collected },
  });
  if (!payload?.data) throw new ApiError("Respons ubah status pesanan tidak lengkap.", 500);
  return payload.data;
}
