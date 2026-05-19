export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { Music2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { AppNavDesktop, AppNavMobile } from "@/components/AppNav";
import { LogoutButton } from "@/components/LogoutButton";
import { ThemeSelector } from "@/components/ThemeSelector";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  if (!supabase) {
    redirect("/login?error=config");
  }

  let user = null;
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error("auth.getUser:", error.message);
    }
    user = data.user;
  } catch (err) {
    console.error("auth.getUser failed:", err);
  }

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-base-200 pb-20 sm:pb-8">
      <header className="navbar border-b border-base-300 bg-base-100 px-2 shadow-sm sm:px-4">
        <div className="navbar-start min-w-0">
          <Link href="/dashboard" className="flex min-w-0 items-center gap-2">
            <Music2 className="h-7 w-7 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0">
              <span className="block truncate text-base font-bold leading-tight sm:text-lg">
                Concert Cost Tracker
              </span>
              <p className="hidden text-xs text-base-content/60 md:block">
                Track spending and fun at every show
              </p>
            </div>
          </Link>
        </div>

        <div className="navbar-center hidden sm:flex">
          <AppNavDesktop />
        </div>

        <div className="navbar-end shrink-0 gap-1 sm:gap-2">
          <ThemeSelector compact />
          <span className="hidden max-w-[10rem] truncate text-xs opacity-70 xl:inline">
            {user.email}
          </span>
          <LogoutButton />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>

      <AppNavMobile />
    </div>
  );
}
