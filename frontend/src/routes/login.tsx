import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Stethoscope } from "lucide-react";
import { loginSchema, type LoginValues } from "@/lib/schemas";
import { DEMO_CREDENTIALS, useAuthStore } from "@/lib/store/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useEffect } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — MediCare" }] }),
  component: LoginPage,
});

function LoginPage() {
  const login = useAuthStore((s) => s.login);
  const authed = useAuthStore((s) => s.authenticated);
  const navigate = useNavigate();

  useEffect(() => {
    if (authed) navigate({ to: "/dashboard", replace: true });
  }, [authed, navigate]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: DEMO_CREDENTIALS,
  });

  async function onSubmit(v: LoginValues) {
    const r = await login(v.email, v.password);
    if (r.ok) {
      toast.success("Welcome back, Clinic Manager");
      navigate({ to: "/dashboard", replace: true });
    } else {
      toast.error(r.error ?? "Login failed");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/10 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <Stethoscope className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold">MediCare Clinic</h1>
          <p className="text-sm text-muted-foreground">Medicine Inventory Management</p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-xl">
          <h2 className="text-lg font-semibold">Sign in as Clinic Manager</h2>
          <p className="text-sm text-muted-foreground">Access your inventory dashboard.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
            <div>
              <Label className="mb-1.5 block text-sm">Email</Label>
              <Input type="email" placeholder="manager@clinic.test" {...register("email")} />
              {errors.email && (
                <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Label className="mb-1.5 block text-sm">Password</Label>
              <Input type="password" placeholder="••••••••" {...register("password")} />
              {errors.password && (
                <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              Sign in
            </Button>
          </form>

          <div className="mt-5 rounded-lg border border-dashed bg-muted/40 p-3 text-xs">
            <div className="font-semibold text-foreground">Demo credentials</div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <div className="font-mono text-muted-foreground">
                {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setValue("email", DEMO_CREDENTIALS.email);
                  setValue("password", DEMO_CREDENTIALS.password);
                }}
              >
                Fill
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
