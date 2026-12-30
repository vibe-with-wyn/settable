"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Trash2 } from "lucide-react";

import { deleteProgram } from "../actions/delete-program.action";

import { Loader } from "@/components/ui/loader";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DeleteProgramButtonProps {
  programId: string;
  programTitle: string;
}

export function DeleteProgramButton({ programId, programTitle }: DeleteProgramButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteProgram(programId);
      setIsModalOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Error deleting program:", error);
      alert(error instanceof Error ? error.message : "Erreur lors de la suppression");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Button
        aria-label={`Delete ${programTitle}`}
        className="text-red-600 hover:bg-red-500/10 hover:text-red-600 dark:text-red-400"
        onClick={() => setIsModalOpen(true)}
        size="small"
        type="button"
        variant="outline-general"
      >
        <Trash2 className="h-4 w-4" />
      </Button>

      <Dialog onOpenChange={setIsModalOpen} open={isModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/12 text-red-600 dark:bg-red-500/15 dark:text-red-400">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <span>Confirmer la suppression</span>
            </DialogTitle>
            <DialogDescription className="pt-1">
              Êtes-vous sûr de vouloir supprimer le programme <strong className="text-[#111518] dark:text-white">{programTitle}</strong> ?
              Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Cette action supprimera toutes les semaines, séances et exercices associés.</span>
          </div>

          <DialogFooter>
            <Button disabled={isDeleting} onClick={() => setIsModalOpen(false)} type="button" variant="secondary">
              Annuler
            </Button>
            <Button disabled={isDeleting} onClick={handleDelete} type="button" variant="destructive">
              {isDeleting ? (
                <>
                  <Loader size={16} />
                  <span>Suppression...</span>
                </>
              ) : (
                "Supprimer"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
