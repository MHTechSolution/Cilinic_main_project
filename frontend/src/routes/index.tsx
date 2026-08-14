import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useAuthStore } from "@/lib/store/auth";

function Home() {
  const authed = useAuthStore((state) => state.authenticated);

  return <Navigate to={authed ? "/dashboard" : "/login"} />;
}

export const Route = createFileRoute("/")({
  component: Home,
});