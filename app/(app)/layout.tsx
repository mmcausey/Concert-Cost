export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { Music2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { AppNav } from "@/components/AppNav";
import { LogoutButton } from "@/components/LogoutButton";
import { ThemeSelector } from "@/components/ThemeSelector";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <header className="navbar border-b border-base-300 bg-base-100 px-4 shadow-sm">
        <div className="flex-1 flex-col items-start gap-0 sm:flex-row sm:items-center sm:gap-3">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Music2 className="h-7 w-7 text-primary" aria-hidden />
            <div>
              <span className="text-lg font-bold leading-tight">
                Concert Cost Tracker
              </span>
              <p className="hidden text-xs text-base-content/60 sm:block">
                Track spending and fun at every show
              </p>
            </div>
          </Link>
        </div>

        <div className="flex-none flex flex-wrap items-center justify-end gap-2">
          <AppNav />
          <ThemeSelector compact />
          <span className="hidden max-w-[12rem] truncate text-xs opacity-70 lg:inline">
            {user.email}
          </span>
          <LogoutButton />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}
