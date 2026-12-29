"use client";

import { useState } from "react";
import { CheckCircle2, FileUp, Upload, X } from "lucide-react";

import { parseWorkoutCsv, type WorkoutCsvParseResult } from "../lib/csv-importer";

interface WorkoutImportModalProps {
  open: boolean;
  onClose: () => void;
}

export function WorkoutImportModal({ open, onClose }: WorkoutImportModalProps) {
  const [csvText, setCsvText] = useState("");
  const [preview, setPreview] = useState<WorkoutCsvParseResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState<string>("");

  if (!open) return null;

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
    <div className="fixed inset-0 z-modal flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#FFFFFF] dark:bg-[#1A1E22] p-6 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-[#161A1D] dark:text-[#F1F3F5]">Import Workouts (1-Click CSV)</h3>
          <button
            aria-label="Close"
            className="rounded-lg p-1.5 text-[#5C6670] hover:bg-[#EDF0F2] dark:hover:bg-[#282E34]"
            onClick={onClose}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm text-[#5C6670] dark:text-[#94A0AB] mb-4">
          Bring your history from <strong>Strong</strong>, <strong>Hevy</strong>, or <strong>FitNotes</strong>. Settable detects the format automatically.
        </p>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DCE2E6] dark:border-[#282E34] bg-[#F8F9FA] dark:bg-[#111315] px-4 py-7 text-center hover:border-[#1B7A5E] transition-colors">
          <FileUp className="mb-2 h-6 w-6 text-[#1B7A5E] dark:text-[#22A07B]" />
          <span className="text-sm font-semibold text-[#161A1D] dark:text-[#F1F3F5]">Choose a CSV file</span>
          <span className="mt-1 text-xs text-[#5C6670] dark:text-[#94A0AB]">Strong, Hevy, or FitNotes .csv export</span>
          <input accept=".csv,text/csv" className="hidden" onChange={handleFileChange} type="file" />
        </label>

        {preview && (
          <div className="mt-4 rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#EDF0F2] dark:bg-[#111315] p-3.5 text-sm">
            {preview.ok ? (
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-semibold text-[#1B7A5E] dark:text-[#22A07B]">
                  <CheckCircle2 className="h-4 w-4" />
                  Detected {preview.format.toUpperCase()} export
                </div>
                <p className="text-xs text-[#5C6670] dark:text-[#94A0AB] tabular-nums">
                  {preview.sessions.length} workout(s) ·{" "}
                  {preview.sessions.reduce((acc, s) => acc + s.exercises.reduce((a, ex) => a + ex.sets.length, 0), 0)} sets ready to import
                </p>
              </div>
            ) : (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">{preview.error}</p>
            )}
          </div>
        )}

        {resultMessage && <p className="mt-3 text-xs font-medium text-[#1B7A5E] dark:text-[#22A07B]">{resultMessage}</p>}

        <div className="mt-5 flex justify-end gap-2">
          <button
            className="rounded-xl px-4 py-2 text-sm font-medium text-[#5C6670] hover:bg-[#EDF0F2] dark:hover:bg-[#282E34]"
            onClick={onClose}
            type="button"
          >
            Cancel
          </button>
          <button
            className="flex items-center gap-1.5 rounded-xl bg-[#1B7A5E] dark:bg-[#22A07B] px-4 py-2 text-sm font-semibold text-white dark:text-[#0B1411] hover:bg-[#15634C] disabled:opacity-50"
            disabled={!preview?.ok || submitting}
            onClick={() => void handleImport()}
            type="button"
          >
            <Upload className="h-4 w-4" />
            {submitting ? "Importing..." : "Import Workouts"}
          </button>
        </div>
      </div>
    </div>
  );
}
