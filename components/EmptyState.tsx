import Link from "next/link";
import { Music2 } from "lucide-react";

type EmptyStateProps = {
  message?: string;
  showAddLink?: boolean;
};

export function EmptyState({
  message = "No concerts logged yet. Add your first concert to start seeing your dashboard.",
  showAddLink = true,
}: EmptyStateProps) {
  const Box = "div" as const;
  return (
    <Box className="card bg-base-200/50 border border-base-300 shadow-sm">
      <Box className="card-body items-center py-12 text-center">
        <Music2 className="h-12 w-12 text-primary opacity-80" aria-hidden />
        <p className="max-w-md text-base-content/80">{message}</p>
        {showAddLink && (
          <Link href="/add" className="btn btn-primary btn-sm mt-2">
            Add your first concert
          </Link>
        )}
      </Box>
    </Box>
  );
}
