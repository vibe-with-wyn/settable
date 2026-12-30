"use client";

import { useState } from "react";
import { CheckCircle2, FileUp, Upload } from "lucide-react";

import { parseWorkoutCsv, type WorkoutCsvParseResult } from "../lib/csv-importer";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface WorkoutImportModalProps {
  open: boolean;
  onClose: () => void;
}

export function WorkoutImportModal({ open, onClose }: WorkoutImportModalProps) {
  const [csvText, setCsvText] = useState("");
  const [preview, setPreview] = useState<WorkoutCsvParseResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState<string>("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setCsvText(text);
    setResultMessage("");
    setPreview(parseWorkoutCsv(text));
  };

  const handleImport = async () => {
    if (!csvText.trim() || !preview?.ok) return;
    setSubmitting(true);
    setResultMessage("");
    try {
      const res = await fetch("/api/workouts/import", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ csvText }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        importedSessions?: number;
        importedSets?: number;
        error?: string;
      };
      if (data.ok) {
        setResultMessage(`Imported ${data.importedSessions} workout(s) and ${data.importedSets} set(s) into Settable.`);
      } else {
        setResultMessage(data.error || "Import failed.");
      }
    } catch {
      setResultMessage("Network error while importing workouts.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      open={open}
    >
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Import Workouts (1-Click CSV)</DialogTitle>
          <DialogDescription>
            Bring your history from <strong className="text-[#111518] dark:text-white">Strong</strong>,{" "}
            <strong className="text-[#111518] dark:text-white">Hevy</strong>, or{" "}
            <strong className="text-[#111518] dark:text-white">FitNotes</strong>. Settable detects the format automatically.
          </DialogDescription>
        </DialogHeader>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-black/[0.10] bg-[#F2F4F7]/70 px-4 py-7 text-center transition-colors hover:border-[#1B7A5E]/60 dark:border-white/[0.12] dark:bg-black/60 dark:hover:border-[#22A07B]/60">
          <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1B7A5E]/12 text-[#1B7A5E] dark:bg-[#22A07B]/18 dark:text-[#22A07B]">
            <FileUp className="h-5 w-5" />
          </div>
          <span className="text-sm font-semibold text-[#111518] dark:text-white">Choose a CSV file</span>
          <span className="mt-1 text-xs text-[#5C6670] dark:text-[#8E98A3]">Strong, Hevy, or FitNotes .csv export</span>
          <input accept=".csv,text/csv" className="sr-only" onChange={handleFileChange} type="file" />
        </label>

        {preview && (
          <div className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7] p-3.5 text-sm dark:border-white/[0.08] dark:bg-black/70">
            {preview.ok ? (
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-semibold text-[#1B7A5E] dark:text-[#22A07B]">
                  <CheckCircle2 className="h-4 w-4" />
                  Detected {preview.format.toUpperCase()} export
                </div>
                <p className="text-xs tabular-nums text-[#5C6670] dark:text-[#8E98A3]">
                  {preview.sessions.length} workout(s) ·{" "}
                  {preview.sessions.reduce((acc, s) => acc + s.exercises.reduce((a, ex) => a + ex.sets.length, 0), 0)} sets ready to import
                </p>
              </div>
            ) : (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">{preview.error}</p>
            )}
          </div>
        )}

        {resultMessage && (
          <p aria-live="polite" className="text-xs font-medium text-[#1B7A5E] dark:text-[#22A07B]" role="status">
            {resultMessage}
          </p>
        )}

        <DialogFooter>
          <Button onClick={onClose} type="button" variant="secondary">
            Cancel
          </Button>
          <Button disabled={!preview?.ok || submitting} onClick={() => void handleImport()} type="button">
            <Upload className="h-4 w-4" />
            {submitting ? "Importing..." : "Import Workouts"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
