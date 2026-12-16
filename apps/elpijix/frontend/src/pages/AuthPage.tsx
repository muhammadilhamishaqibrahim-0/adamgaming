import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, Server, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { LisaAvatar } from "../components/lisa/LisaAvatar";
import { Lpg3DViewer } from "../components/3d/Lpg3DViewer";
import { SplitRevealHeading } from "../components/motion/Motion";
import { ServerSettings } from "../components/layout/ServerSettings";
import { sfx } from "../lib/audio";
import { apiError } from "../lib/api";
import { hapticSuccess, hapticWarning } from "../lib/native";
import { useAuthStore } from "../stores/authStore";
import type { Role } from "../types";

export function AuthPage() {
  const navigate = useNavigate(); const login = useAuthStore((state) => state.login); const register = useAuthStore((state) => state.register); const demoLogin = useAuthStore((state) => state.demoLogin); const status = useAuthStore((state) => state.status);
  const [mode, setMode] = useState<"login" | "register">("login"); const [fullName, setFullName] = useState(""); const [organization, setOrganization] = useState("Rumah Tangga"); const [email, setEmail] = useState("admin@elpijix.id"); const [password, setPassword] = useState(""); const [showPassword, setShowPassword] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState<string | null>(null);
  const autoStarted = useRef(false);
  useEffect(() => {
    const peran = new URLSearchParams(window.location.search).get("peran");
    const state = useAuthStore.getState();
    if (!peran || !["admin", "petugas", "warga"].includes(peran)) {
      if (state.status === "authenticated") navigate("/app", { replace: true });
      return;
    }
    // Tunggu pemeriksaan sesi selesai; token kedaluwarsa tidak boleh memblokir demo.
    if (state.status === "idle" || state.status === "loading") return;
    if (state.status === "authenticated" && state.user?.role === peran) {
      navigate("/app", { replace: true });
      return;
    }
    if (autoStarted.current) return;
    autoStarted.current = true;
    setBusy(true);
    setError(null);
    void demoLogin(peran as Role)
      .then(() => { sfx.playSuccessChime(); navigate("/app", { replace: true }); })
      .catch((caught) => setError(apiError(caught)))
      .finally(() => setBusy(false));
  }, [demoLogin, navigate, status]);

  const submit = async (event: FormEvent): Promise<void> => { event.preventDefault(); setBusy(true); setError(null); try { if (mode === "login") await login(email.trim(), password); else await register(fullName, email.trim(), password, organization); sfx.playSuccessChime(); await hapticSuccess(); navigate("/app", { replace: true }); } catch (caught) { setError(apiError(caught)); await hapticWarning(); } finally { setBusy(false); } };
  const demo = async (role: Role): Promise<void> => { setBusy(true); setError(null); try { await demoLogin(role); sfx.playSuccessChime(); navigate("/app", { replace: true }); } catch (caught) { setError(apiError(caught)); } finally { setBusy(false); } };
  return <div className="app-grid-texture app-washes grid min-h-dvh bg-canvas lg:grid-cols-2" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
    <section className="relative hidden min-h-dvh overflow-hidden border-r border-slate-200 bg-gradient-to-br from-white/80 via-white/60 to-emerald-100/70 p-10 backdrop-blur-xl lg:flex lg:flex-col lg:justify-between"><div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" /><div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl" /><button type="button" onClick={() => navigate("/")} className="relative text-sm font-semibold text-slate-500 hover:text-slate-950"><ArrowLeft className="mr-2 inline h-4 w-4" />Kembali</button><div className="relative"><p className="text-[11px] font-bold uppercase tracking-[.18em] text-melon-dark">E-LPG Rayhan · Pangkalan gas pintar</p><SplitRevealHeading tag="h1" className="mt-4 text-4xl font-black leading-[1.08] tracking-[-.04em]" text="Kas pangkalan, stok tabung, kuota warga. Semua lebih mudah." /><p className="mt-5 max-w-lg leading-relaxed text-slate-500">Pantau LPG Melon, Bright Gas, Elpiji; proses pesanan; audit transaksi; dan lihat prediksi yang bisa dipahami.</p><div className="mt-5 rounded-3xl border border-white/70 bg-white/50 p-3 shadow-glass backdrop-blur-xl"><LisaAvatar emotion="happy" speech="Pilih peran demo atau masuk dengan akun." compact /></div></div>
    <div className="mt-8 grid h-[420px] w-full grid-cols-3 gap-2">
      <div className="col-span-1 rounded-2xl border border-slate-200 bg-slate-50 p-2 text-center"><div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">HET</div><div className="text-sm font-black text-slate-900">Rp 20.000</div></div>
      <div className="col-span-1 rounded-2xl border border-slate-200 bg-slate-50 p-2 text-center"><div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Distribusi Real-Time</div><div className="text-sm font-black text-slate-900">3 Peran Terintegrasi</div></div>
      <div className="col-span-1 rounded-2xl border border-slate-200 bg-slate-50 p-2 text-center"><div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Varian</div><div className="text-sm font-black text-slate-900">Melon · Bright · Elpiji</div></div>
    </div>
    <div className="mt-4 h-[360px] w-full"><Lpg3DViewer variant="LPG 3 kg (Melon)" /></div>
    <p className="text-xs text-slate-400">Data demo menggunakan 180 hari riwayat distribusi LPG.</p></section>
    <section className="grid min-h-dvh place-items-center p-4 sm:p-8"><div className="w-full max-w-md" style={{ perspective: "1400px" }}><motion.div key={mode} initial={{ opacity: 0, y: 14, rotateY: mode === "login" ? -38 : 38 }} animate={{ opacity: 1, y: 0, rotateY: 0 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }} style={{ transformStyle: "preserve-3d" }}>
      <button type="button" onClick={() => navigate("/")} className="mb-6 flex items-center gap-2 lg:hidden"><span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-950 text-white"><Sparkles className="h-4 w-4" /></span><span className="font-black">E-LPG Rayhan</span></button>
      <div className="card p-5 shadow-lift sm:p-7"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-2xl font-black tracking-[-.03em]">{mode === "login" ? "Masuk ke dasbor" : "Buat akun warga"}</h2><p className="mt-1 text-sm text-slate-500">Kelola pembelian LPG dengan lebih teratur.</p></div><button type="button" onClick={() => navigate("/")} className="hidden text-xs text-slate-400 lg:block">← Landing</button></div>
        <div className="mb-5 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1"><button type="button" className={`rounded-lg px-3 py-2 text-xs font-bold ${mode === "login" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"}`} onClick={() => setMode("login")}>Masuk</button><button type="button" className={`rounded-lg px-3 py-2 text-xs font-bold ${mode === "register" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"}`} onClick={() => setMode("register")}>Daftar</button></div>
        <form onSubmit={(event) => void submit(event)} className="space-y-4">
          {mode === "register" ? <><div><label className="label" htmlFor="full-name">Nama lengkap</label><input id="full-name" className="field" value={fullName} onChange={(event) => setFullName(event.target.value)} required minLength={2} placeholder="Budi Santoso" autoComplete="name" /></div><div><label className="label" htmlFor="organization">Rumah tangga / pangkalan</label><input id="organization" className="field" value={organization} onChange={(event) => setOrganization(event.target.value)} placeholder="Rumah Tangga RT 04" /></div></> : null}
          <div><label className="label" htmlFor="email">Email</label><div className="relative"><Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" /><input id="email" className="field pl-9" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="nama@email.id" autoComplete="email" /></div></div>
          <div><label className="label" htmlFor="password">Password</label><div className="relative"><LockKeyhole className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" /><input id="password" className="field pl-9 pr-10" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={mode === "register" ? 8 : 1} autoComplete={mode === "register" ? "new-password" : "current-password"} /><button type="button" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
          {error ? <div className="rounded-xl border border-safety/25 bg-safety/10 p-3 text-xs text-safety-crimson" role="alert">{error}</div> : null}
          <button type="submit" className="btn-primary w-full py-3" disabled={busy || status === "loading"}>{busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}{mode === "login" ? "Masuk" : "Daftar"}</button>
        </form>
        <div className="my-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400"><span className="h-px flex-1 bg-slate-200" />1 klik demo peran<span className="h-px flex-1 bg-slate-200" /></div>
        <div className="grid gap-2"><button type="button" className="btn-secondary w-full" disabled={busy} onClick={() => void demo("admin")}>Masuk sebagai Admin Pangkalan</button><button type="button" className="btn-secondary w-full" disabled={busy} onClick={() => void demo("petugas")}>Masuk sebagai Petugas Pangkalan</button><button type="button" className="btn-secondary w-full" disabled={busy} onClick={() => void demo("warga")}>Masuk sebagai Warga</button></div>
        {mode === "login" ? <p className="mt-4 text-center text-[11px] text-slate-400">Akun demo siap pakai. Atau masuk dengan email di atas.</p> : null}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2"><ServerSettings /><span className="flex items-center gap-1 text-[10px] text-slate-400"><Server className="h-3 w-3" />API Base URL aman untuk LAN</span></div>
      <p className="mt-3 text-center text-[11px] text-slate-400"><button type="button" onClick={() => navigate("/")} className="hover:underline">← Kembali ke beranda</button></p>
    </motion.div></div></section>
  </div>;
}
