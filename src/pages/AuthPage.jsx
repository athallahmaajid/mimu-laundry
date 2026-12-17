import { useState } from "react";
import {
  AlertIcon,
  ArrowRightIcon,
  BrandIcon,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from "../components/Icons.jsx";
import { login, register } from "../lib/api.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

const FEATURES = [
  "Catat pesanan dan cetak bon dalam satu langkah.",
  "Pantau pengeluaran harian tanpa catatan tercecer.",
  "Tandai pesanan yang sudah diambil pelanggan.",
];

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isRegister = mode === "register";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  };

  const switchMode = (nextMode) => {
    if (submitting || nextMode === mode) return;
    setMode(nextMode);
    setError("");
    setNotice("");
    setForm((current) => ({ ...current, password: "", confirmPassword: "" }));
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const validate = () => {
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (isRegister) {
      if (!name) return "Nama lengkap wajib diisi.";
      if (name.length > 80) return "Nama maksimal 80 karakter.";
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return "Format email tidak valid.";
    }
    if (form.password.length < MIN_PASSWORD_LENGTH || form.password.length > 72) {
      return `Password harus ${MIN_PASSWORD_LENGTH}-72 karakter.`;
    }
    if (isRegister && form.password !== form.confirmPassword) {
      return "Konfirmasi password tidak cocok.";
    }
    return null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setNotice("");
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    setSubmitting(true);
    setError("");
    setNotice("");

    try {
      if (isRegister) {
        const result = await register({ name, email, password: form.password });
        if (result.requiresConfirmation) {
          setMode("login");
          setForm((current) => ({ ...current, password: "", confirmPassword: "" }));
          setShowPassword(false);
          setShowConfirmPassword(false);
          setNotice(
            result.message || "Akun dibuat. Cek email untuk konfirmasi sebelum login.",
          );
        }
      } else {
        await login({ email, password: form.password });
      }
    } catch (submitError) {
      setError(submitError?.message || "Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-showcase" aria-label="Tentang Bersih Studio">
        <div className="auth-showcase-glow auth-showcase-glow-top" aria-hidden="true" />
        <div className="auth-showcase-glow auth-showcase-glow-bottom" aria-hidden="true" />

        <div className="auth-brand">
          <span className="auth-brand-mark" aria-hidden="true">
            <BrandIcon />
          </span>
          <span className="auth-brand-copy">
            <strong>Bersih Studio</strong>
            <small>LAUNDRY &amp; CARE</small>
          </span>
        </div>

        <div className="auth-showcase-body">
          <span className="auth-eyebrow">DASHBOARD OPERASIONAL</span>
          <h1>
            Kelola laundry Anda dengan <span>lebih rapi.</span>
          </h1>
          <p>
            Kasir, bon, pengeluaran, dan riwayat pengambilan pesanan dalam satu
            dashboard yang terhubung ke server.
          </p>

          <ul className="auth-features">
            {FEATURES.map((feature) => (
              <li key={feature}>
                <span className="auth-feature-icon" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="auth-showcase-foot">
          © {new Date().getFullYear()} Bersih Studio · Laundry &amp; Care
        </p>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <div className="auth-card-head">
            <span className="auth-card-eyebrow">{isRegister ? "MULAI SEKARANG" : "SELAMAT DATANG KEMBALI"}</span>
            <h2>{isRegister ? "Buat akun baru" : "Masuk ke akun"}</h2>
            <p>
              {isRegister
                ? "Daftarkan akun untuk mulai mencatat pesanan di server."
                : "Gunakan email dan password akun Bersih Studio Anda."}
            </p>
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Pilih mode akun">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className={`auth-tab${mode === "login" ? " is-active" : ""}`}
              onClick={() => switchMode("login")}
              disabled={submitting}
            >
              Masuk
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              className={`auth-tab${mode === "register" ? " is-active" : ""}`}
              onClick={() => switchMode("register")}
              disabled={submitting}
            >
              Daftar
            </button>
          </div>

          {notice ? (
            <div className="auth-alert is-success" role="status">
              <CheckIcon />
              <span>{notice}</span>
            </div>
          ) : null}

          {error ? (
            <div className="auth-alert is-error" role="alert">
              <AlertIcon />
              <span>{error}</span>
            </div>
          ) : null}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {isRegister ? (
              <div className="auth-field">
                <label htmlFor="auth-name">Nama lengkap</label>
                <div className="auth-input-wrap">
                  <UserIcon />
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Contoh: Athallah Maajid"
                    maxLength="80"
                    required
                    value={form.name}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                </div>
              </div>
            ) : null}

            <div className="auth-field">
              <label htmlFor="auth-email">Email</label>
              <div className="auth-input-wrap">
                <MailIcon />
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nama@email.com"
                  maxLength="254"
                  required
                  value={form.email}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="auth-password">Password</label>
              <div className="auth-input-wrap">
                <LockIcon />
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  placeholder={isRegister ? "Minimal 8 karakter" : "Masukkan password"}
                  maxLength="72"
                  required
                  value={form.password}
                  onChange={handleChange}
                  disabled={submitting}
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((current) => !current)}
                  disabled={submitting}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {isRegister ? (
              <div className="auth-field">
                <label htmlFor="auth-confirm-password">Konfirmasi password</label>
                <div className="auth-input-wrap">
                  <LockIcon />
                  <input
                    id="auth-confirm-password"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Ulangi password"
                    maxLength="72"
                    required
                    value={form.confirmPassword}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    aria-label={
                      showConfirmPassword
                        ? "Sembunyikan konfirmasi password"
                        : "Tampilkan konfirmasi password"
                    }
                    aria-pressed={showConfirmPassword}
                    onClick={() => setShowConfirmPassword((current) => !current)}
                    disabled={submitting}
                  >
                    {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
              </div>
            ) : null}

            <button className="auth-submit" type="submit" disabled={submitting}>
              <span>
                {submitting
                  ? isRegister
                    ? "Mendaftarkan akun..."
                    : "Memproses..."
                  : isRegister
                    ? "Daftar akun"
                    : "Masuk"}
              </span>
              {submitting ? (
                <span className="spinner spinner-light" aria-hidden="true" />
              ) : (
                <ArrowRightIcon />
              )}
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
            <button
              type="button"
              onClick={() => switchMode(isRegister ? "login" : "register")}
              disabled={submitting}
            >
              {isRegister ? "Masuk di sini" : "Daftar sekarang"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
