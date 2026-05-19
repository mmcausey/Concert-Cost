export const dynamic = "force-dynamic";

import { Music } from "lucide-react";
import { AuthForm } from "@/components/AuthForm";
import { ThemeSelector } from "@/components/ThemeSelector";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const showConfigHelp = error === "config";

  return (
    <main className="min-h-screen hero-gradient">
      <header className="flex items-center justify-end p-4 sm:p-6">
        <ThemeSelector />
      </header>

      {showConfigHelp && (
        <div className="mx-auto max-w-lg px-4 pb-4">
          <div role="alert" className="alert alert-warning text-sm">
            <span>
              Supabase settings are missing on this server. Add{" "}
              <strong>NEXT_PUBLIC_SUPABASE_URL</strong> and{" "}
              <strong>NEXT_PUBLIC_SUPABASE_ANON_KEY</strong> in Vercel (or
              .env.local locally), then restart.
            </span>
          </div>
        </div>
      )}

      <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pb-16 pt-4 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-8">
        <div className="max-w-xl space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-2 text-sm font-medium text-primary">
            <Music className="h-4 w-4" aria-hidden />
            Your concerts, your stats
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Concert Cost Tracker
          </h1>
          <p className="text-lg text-base-content/75">
            Log the shows you&apos;ve been to, track every dollar you spent, and
            see which concerts gave you the most fun for your money.
          </p>
          <ul className="hidden space-y-2 text-base-content/70 sm:block">
            <li>• Add ticket, travel, food, and merch costs</li>
            <li>• Rate how much fun you had (1–10)</li>
            <li>• Dashboard charts and &quot;Fun Points per $100&quot;</li>
          </ul>
        </div>

        <AuthForm />
      </section>
    </main>
  );
}
