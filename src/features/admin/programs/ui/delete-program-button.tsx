"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

import { deleteProgram } from "../actions/delete-program.action";

import { brandedToast } from "@/components/ui/toast";
import { Loader } from "@/components/ui/loader";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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
      brandedToast({ title: "Program deleted", variant: "success" });
      router.refresh();
    } catch (error) {
      console.error("Error deleting program:", error);
      brandedToast({
        title: error instanceof Error ? error.message : "Could not delete program",
        variant: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Button
        aria-label={`Delete ${programTitle}`}
        onClick={() => setIsModalOpen(true)}
        size="small"
        type="button"
        variant="destructive-subtle"
      >
        <Trash2 className="h-4 w-4" />
      </Button>

      <Dialog onOpenChange={setIsModalOpen} open={isModalOpen}>
        <DialogContent className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Delete program?</DialogTitle>
            <DialogDescription>
              This permanently removes <strong className="font-semibold text-[#111518] dark:text-white">{programTitle}</strong> and all of its
              weeks, sessions, and exercises.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-2 pt-1">
            <Button autoFocus className="w-full" disabled={isDeleting} onClick={() => setIsModalOpen(false)} size="large" type="button" variant="secondary">
              Cancel
            </Button>
            <Button className="w-full" disabled={isDeleting} onClick={handleDelete} size="large" type="button" variant="destructive">
              {isDeleting ? (
                <>
                  <Loader size={16} />
                  <span>Deleting...</span>
                </>
              ) : (
                "Delete program"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
