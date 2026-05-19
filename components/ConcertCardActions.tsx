"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type ConcertCardActionsProps = {
  concertId: string;
  concertName: string;
};

export function ConcertCardActions({
  concertId,
  concertName,
}: ConcertCardActionsProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setDeleting(true);
    setError(null);

    const supabase = createClient();
    const { error: deleteError } = await supabase
      .from("concerts")
      .delete()
      .eq("id", concertId);

    setDeleting(false);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    dialogRef.current?.close();
    router.refresh();
  }

  return (
    <>
      <div className="card-actions justify-end border-t border-base-300 pt-3 mt-1">
        <Link
          href={`/concerts/${concertId}/edit`}
          className="btn btn-ghost btn-sm gap-1"
        >
          <Pencil className="h-4 w-4" aria-hidden />
          Edit
        </Link>
        <button
          type="button"
          className="btn btn-ghost btn-sm gap-1 text-error"
          onClick={() => dialogRef.current?.showModal()}
        >
          <Trash2 className="h-4 w-4" aria-hidden />
          Delete
        </button>
      </div>

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3 className="text-lg font-bold">Delete concert?</h3>
          <p className="py-3 text-sm opacity-80">
            This will permanently remove <strong>{concertName}</strong>. This
            cannot be undone.
          </p>
          {error && <p className="text-sm text-error mb-2">{error}</p>}
          <div className="modal-action">
            <form method="dialog" className="flex gap-2">
              <button type="submit" className="btn btn-ghost">
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-error"
                disabled={deleting}
                onClick={handleDelete}
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </form>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="submit">close</button>
        </form>
      </dialog>
    </>
  );
}
