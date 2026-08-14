import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useAuthStore } from "@/lib/store/auth";
import { useMedicineStore } from "@/lib/store/medicines";
import { useCategoryStore } from "@/lib/store/categories";
import { useSupplierStore } from "@/lib/store/suppliers";
import { useSettingsStore } from "@/lib/store/settings";
import { useAuditStore } from "@/lib/store/audit";

export const Route = createFileRoute("/_app")({
  ssr: false,
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    const authed = useAuthStore.getState().authenticated;
    if (!authed) throw redirect({ to: "/login" });
  },
  component: AppLayout,
});

// Loads everything the authenticated app needs from the real backend once
// per session, then every page just reads the (now server-backed) zustand
// stores exactly like before. No page/component needs its own data-fetching
// logic — this is the single entry point for that.
function AppLayout() {
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    useCategoryStore.getState().fetchAll();
    useSupplierStore.getState().fetchAll();
    useSettingsStore.getState().fetchAll();
    useAuditStore.getState().fetchAll();
    useMedicineStore.getState().fetchAll();
  }, []);

  return <Outlet />;
}
