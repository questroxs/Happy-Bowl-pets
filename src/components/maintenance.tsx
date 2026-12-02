import { LogoMark } from "@/components/logo";

export const SITE_MAINTENANCE = false;

export function MaintenanceScreen() {
  return (
    <main className="mx-auto flex min-h-screen w-[min(100%-2rem,32rem)] flex-col items-center justify-center text-center">
      <LogoMark className="size-14 text-base" />
      <p className="mt-6 text-sm font-semibold tracking-widest text-terra uppercase">Happy Bowl Pets Co.</p>
      <h1 className="mt-3 font-display text-4xl font-medium tracking-tight">Down for maintenance</h1>
      <p className="mt-4 text-base text-ink/80">
        We’re upgrading the shop. Be back soon.
      </p>
      <p className="mt-2 text-base font-medium text-sage-dark">Stay tuned.</p>
    </main>
  );
}
