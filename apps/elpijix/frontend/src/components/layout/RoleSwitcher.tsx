import { Check } from "lucide-react";
import { motion, type Transition } from "framer-motion";
import { getRoleLabel, getRoleDetail, cn } from "../../lib/format";
import { sfx } from "../../lib/audio";
import { hapticTap } from "../../lib/native";
import { useAuthStore } from "../../stores/authStore";
import type { Role } from "../../types";

const ROLES: Array<{ value: Role; label: string; detail: string }> = [
  { value: "warga", label: "Warga", detail: "Rumah tangga & UMKM" },
  { value: "petugas", label: "Petugas", detail: "Operator pangkalan" },
  { value: "admin", label: "Admin", detail: "Agen & supervisor" },
];

const spring: Transition = { type: "spring", stiffness: 380, damping: 28, mass: 0.9 };

export function RoleSwitcher() {
  const user = useAuthStore((state) => state.user);
  const demoLogin = useAuthStore((state) => state.demoLogin);
  const active = user?.role ?? "warga";

  const switchRole = async (role: Role): Promise<void> => {
    if (role === active) return;
    sfx.playNavTick();
    await hapticTap();
    await demoLogin(role);
  };

  return (
    <div className="relative flex items-center rounded-full border border-slate-200 bg-white/85 p-1 shadow-glass" aria-label="Sakelar peran" title="Beralih peran demo">
      {ROLES.map((role) => (
        <button key={role.value} type="button" onClick={() => void switchRole(role.value)} className={cn("relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-bold transition sm:px-3", active === role.value ? "text-white" : "text-slate-500 hover:bg-slate-100")} aria-pressed={active === role.value} title={role.detail}>
          {active === role.value ? <motion.span layoutId="role-switcher-pill" className="absolute inset-0 rounded-full bg-slate-950" transition={spring} /> : null}
          <span className="relative z-10 flex items-center gap-1">{active === role.value ? <Check className="h-3 w-3" /> : null}{role.label}</span>
        </button>
      ))}
      <span className="sr-only">Peran aktif {getRoleLabel(active)} {getRoleDetail(active)}</span>
    </div>
  );
}
