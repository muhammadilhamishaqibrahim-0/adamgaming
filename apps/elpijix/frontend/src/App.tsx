import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { GlobalClickFeedbackLayer } from "./components/interaction/GlobalClickFeedbackLayer";
import { SplashScreen } from "./components/splash/SplashScreen";
import { AuthPage } from "./pages/AuthPage";
import { DashboardPage } from "./pages/DashboardPage";
import { LandingPage } from "./pages/LandingPage";
import { LisaPage } from "./pages/LisaPage";
import { MlStudioPage } from "./pages/MlStudioPage";
import { PlanningPage } from "./pages/PlanningPage";
import { ShowcasePage } from "./pages/ShowcasePage";
import { TransactionsPage } from "./pages/TransactionsPage";
import { checkSchemaVersion } from "./lib/api";
import { initNativeBridge } from "./lib/native";
import { useAuthStore } from "./stores/authStore";

checkSchemaVersion();
const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 15_000, retry: 1, refetchOnWindowFocus: false }, mutations: { retry: 0 } } });
const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

function ProtectedRoute({ children }: { children: ReactNode }) {
  const token = useAuthStore((state) => state.token); const status = useAuthStore((state) => state.status); const location = useLocation();
  if (!token && status !== "loading") return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  if (!token) return <div className="grid min-h-dvh place-items-center bg-canvas text-sm text-slate-500">Memuat workspace...</div>;
  return <>{children}</>;
}

function AppRoutes() {
  const hydrate = useAuthStore((state) => state.hydrate); useEffect(() => { void hydrate(); void initNativeBridge().catch(() => undefined); }, [hydrate]);
  return <Routes>
    <Route path="/" element={<ErrorBoundary resetKey="landing"><LandingPage /></ErrorBoundary>} />
    <Route path="/auth" element={<ErrorBoundary resetKey="auth"><AuthPage /></ErrorBoundary>} />
    <Route path="/showcase" element={<ErrorBoundary resetKey="showcase"><ShowcasePage /></ErrorBoundary>} />
    <Route path="/app" element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
      <Route index element={<ErrorBoundary resetKey="dashboard"><DashboardPage /></ErrorBoundary>} />
      <Route path="transactions" element={<ErrorBoundary resetKey="transactions"><TransactionsPage /></ErrorBoundary>} />
      <Route path="lisa" element={<ErrorBoundary resetKey="lisa"><LisaPage /></ErrorBoundary>} />
      <Route path="ml" element={<ErrorBoundary resetKey="ml"><MlStudioPage /></ErrorBoundary>} />
      <Route path="planning" element={<ErrorBoundary resetKey="planning"><PlanningPage /></ErrorBoundary>} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

export function App() {
  const [splashDone, setSplashDone] = useState(false); const finishSplash = useCallback(() => setSplashDone(true), []);
  return <QueryClientProvider client={queryClient}><BrowserRouter basename={ROUTER_BASENAME}><AnimatePresence>{!splashDone ? <SplashScreen key="splash" onDone={finishSplash} /> : null}</AnimatePresence><AppRoutes /><GlobalClickFeedbackLayer /></BrowserRouter></QueryClientProvider>;
}
