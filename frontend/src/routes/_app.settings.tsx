import { createFileRoute } from "@tanstack/react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layouts/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ImageUploader } from "@/components/medicine/ImageUploader";
import { useSettingsStore } from "@/lib/store/settings";
import { settingsSchema, type SettingsFormValues } from "@/lib/schemas";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings — MediCare" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const settings = useSettingsStore();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      clinicName: settings.clinicName,
      logo: settings.logo,
      managerName: settings.managerName,
      phone: settings.phone,
      email: settings.email,
      address: settings.address,
      theme: settings.theme,
      language: settings.language,
    },
  });

  function onSubmit(v: SettingsFormValues) {
    settings.update(v);
  }

  return (
    <AppShell title="Settings">
      <div className="mx-auto max-w-3xl space-y-4">
        <div>
          <h2 className="text-2xl font-bold">Clinic Settings</h2>
          <p className="text-sm text-muted-foreground">Update your clinic information and preferences.</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Section title="Clinic">
            <Field label="Clinic Name" error={errors.clinicName?.message}>
              <Input placeholder="Enter clinic name" {...register("clinicName")} />
            </Field>
            <Field label="Address" error={errors.address?.message}>
              <Input placeholder="Street, City" {...register("address")} />
            </Field>
            <div className="md:col-span-2">
              <Label className="mb-2 block text-sm font-medium">Clinic Logo</Label>
              <Controller
                control={control}
                name="logo"
                render={({ field }) => <ImageUploader value={field.value} onChange={field.onChange} />}
              />
            </div>
          </Section>

          <Section title="Manager">
            <Field label="Manager Name" error={errors.managerName?.message}>
              <Input placeholder="Enter name" {...register("managerName")} />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <Input placeholder="+92 300 0000000" {...register("phone")} />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <Input placeholder="manager@clinic.test" {...register("email")} />
            </Field>
          </Section>

          <Section title="Preferences">
            <Field label="Theme">
              <Controller
                control={control}
                name="theme"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
            <Field label="Language">
              <Controller
                control={control}
                name="language"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Urdu">Urdu</SelectItem>
                      <SelectItem value="Arabic">Arabic</SelectItem>
                      <SelectItem value="Spanish">Spanish</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
          </Section>

          <div className="flex justify-end">
            <Button type="submit" size="lg">Save Settings</Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold">{title}</h3>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

