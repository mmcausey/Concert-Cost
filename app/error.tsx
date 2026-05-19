"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const isConfig =
    error.message.includes("Missing Supabase") ||
    error.message.includes("not configured");

  return (
    <main className="flex min-h-screen items-center justify-center bg-base-200 p-6">
      <div className="card max-w-lg bg-base-100 shadow-xl border border-base-300">
        <div className="card-body gap-4">
          <h1 className="text-xl font-bold">Something went wrong</h1>
          {isConfig ? (
            <>
              <p className="text-base-content/80">
                Your live site is missing Supabase settings on Vercel.
              </p>
              <ol className="list-decimal space-y-2 pl-5 text-sm text-base-content/80">
                <li>
                  Vercel → your project → <strong>Settings</strong> →{" "}
                  <strong>Environment Variables</strong>
                </li>
                <li>
                  Add <code className="text-xs">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
                  and <code className="text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
                </li>
                <li>
                  Enable them for <strong>Production</strong> and{" "}
                  <strong>Preview</strong>
                </li>
                <li>
                  <strong>Deployments</strong> → Redeploy
                </li>
              </ol>
            </>
          ) : (
            <p className="text-sm text-base-content/80">{error.message}</p>
          )}
          <div className="flex gap-2">
            <button type="button" className="btn btn-primary" onClick={reset}>
              Try again
            </button>
            <a href="/login" className="btn btn-ghost">
              Go to login
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
