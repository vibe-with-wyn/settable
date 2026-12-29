"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Search, X } from "lucide-react";

import type { NormalizedFood } from "../lib/food-lookup";

interface BarcodeScannerModalProps {
  open: boolean;
  onClose: () => void;
  onFoodFound: (food: NormalizedFood) => void;
}

export function BarcodeScannerModal({ open, onClose, onFoodFound }: BarcodeScannerModalProps) {
  const [barcode, setBarcode] = useState("");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (!open) {
      stopCamera();
      setStatus("");
      setBarcode("");
    }
    return () => stopCamera();
  }, [open]);

  const lookupCode = async (code: string) => {
    const cleaned = code.trim();
    if (!cleaned) return;
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch(`/api/nutrition/search?barcode=${encodeURIComponent(cleaned)}`);
      const data = (await res.json()) as { ok: boolean; items?: NormalizedFood[]; error?: string };
      if (data.ok && data.items && data.items[0]) {
        stopCamera();
        onFoodFound(data.items[0]);
        onClose();
      } else {
        setStatus(data.error || "Product not found in Open Food Facts. Try food search instead.");
      }
    } catch {
      setStatus("Could not reach food database. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const startCameraScan = async () => {
    if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setStatus("Camera access is not available in this browser. Type the barcode number below.");
      return;
    }

    const BarcodeDetectorCtor = (window as unknown as { BarcodeDetector?: new (opts?: { formats?: string[] }) => { detect: (el: HTMLVideoElement) => Promise<Array<{ rawValue: string }>> } }).BarcodeDetector;
    if (!BarcodeDetectorCtor) {
      setStatus("Live camera barcode detection isn't supported in this browser — type the barcode digits below.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      setCameraActive(true);
      setStatus("Point your camera at a barcode...");

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      const detector = new BarcodeDetectorCtor({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] });
      const tick = async () => {
        if (!streamRef.current || !videoRef.current) return;
        try {
          const results = await detector.detect(videoRef.current);
          if (results.length > 0 && results[0].rawValue) {
            const code = results[0].rawValue;
            setBarcode(code);
            await lookupCode(code);
            return;
          }
        } catch {
          // Keep scanning
        }
        if (streamRef.current) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    } catch {
      setStatus("Camera permission denied. Enter the barcode digits manually below.");
      stopCamera();
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-modal flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#FFFFFF] dark:bg-[#1A1E22] p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#161A1D] dark:text-[#F1F3F5]">Free Barcode Lookup</h3>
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
          Scan any packaged food barcode or type the EAN/UPC digits — powered by Open Food Facts, always free.
        </p>

        {cameraActive ? (
          <div className="relative mb-4 overflow-hidden rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-black">
            <video className="h-52 w-full object-cover" muted playsInline ref={videoRef} />
            <button
              className="absolute right-2 top-2 rounded-lg bg-black/70 px-2.5 py-1 text-xs font-medium text-white"
              onClick={stopCamera}
              type="button"
            >
              Stop camera
            </button>
          </div>
        ) : (
          <button
            className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#EDF0F2] dark:bg-[#111315] px-4 py-3 text-sm font-semibold text-[#161A1D] dark:text-[#F1F3F5] hover:border-[#1B7A5E] transition-colors"
            onClick={startCameraScan}
            type="button"
          >
            <Camera className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
            Scan with camera
          </button>
        )}

        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void lookupCode(barcode);
          }}
        >
          <input
            className="flex-1 rounded-xl border border-[#DCE2E6] dark:border-[#282E34] bg-[#F8F9FA] dark:bg-[#111315] px-3.5 py-2.5 text-sm text-[#161A1D] dark:text-[#F1F3F5] tabular-nums focus:border-[#1B7A5E] focus:outline-none"
            onChange={(e) => setBarcode(e.target.value)}
            placeholder="e.g. 3017620422003"
            type="text"
            value={barcode}
          />
          <button
            className="flex items-center gap-1.5 rounded-xl bg-[#1B7A5E] dark:bg-[#22A07B] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#0B1411] hover:bg-[#15634C] disabled:opacity-50"
            disabled={loading || !barcode.trim()}
            type="submit"
          >
            <Search className="h-4 w-4" />
            {loading ? "Finding..." : "Lookup"}
          </button>
        </form>

        {status && <p className="mt-3 text-xs text-[#5C6670] dark:text-[#94A0AB]">{status}</p>}
      </div>
    </div>
  );
}
