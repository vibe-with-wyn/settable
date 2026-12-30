"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Search } from "lucide-react";

import type { NormalizedFood } from "../lib/food-lookup";

import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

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

    const BarcodeDetectorCtor = (
      window as unknown as {
        BarcodeDetector?: new (opts?: { formats?: string[] }) => {
          detect: (el: HTMLVideoElement) => Promise<Array<{ rawValue: string }>>;
        };
      }
    ).BarcodeDetector;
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

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      open={open}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Free Barcode Lookup</DialogTitle>
          <DialogDescription>
            Scan any packaged food barcode or type the EAN/UPC digits — powered by Open Food Facts, always free.
          </DialogDescription>
        </DialogHeader>

        {cameraActive ? (
          <div className="relative overflow-hidden rounded-2xl border border-black/[0.08] bg-black dark:border-white/[0.10]">
            <video className="h-52 w-full object-cover" muted playsInline ref={videoRef} />
            <Button
              className="absolute right-2.5 top-2.5 bg-black/75 text-white hover:bg-black/90"
              onClick={stopCamera}
              size="small"
              type="button"
              variant="ghost"
            >
              Stop camera
            </Button>
          </div>
        ) : (
          <Button className="w-full" onClick={startCameraScan} size="large" type="button" variant="secondary">
            <Camera className="h-4 w-4 text-[#1B7A5E] dark:text-[#22A07B]" />
            Scan with camera
          </Button>
        )}

        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void lookupCode(barcode);
          }}
        >
          <Input
            aria-label="Barcode number"
            autoComplete="off"
            className="tabular-nums"
            inputMode="numeric"
            onChange={(e) => setBarcode(e.target.value)}
            placeholder="e.g. 3017620422003"
            type="text"
            value={barcode}
          />
          <Button className="shrink-0" disabled={loading || !barcode.trim()} type="submit">
            <Search className="h-4 w-4" />
            {loading ? "Finding..." : "Lookup"}
          </Button>
        </form>

        {status && (
          <p aria-live="polite" className="text-xs text-[#5C6670] dark:text-[#8E98A3]" role="status">
            {status}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
