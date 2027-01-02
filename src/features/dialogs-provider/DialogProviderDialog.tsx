"use client";

import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/components/ui/button";

import { Loader } from "../../components/ui/loader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";

import type { ReactNode } from "react";

export type ConfirmationDialogProps = {
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void | Promise<void>;
    variant?: "default" | "destructive";
  };
  cancel?: {
    label: string;
    onClick: () => void | Promise<void>;
  };
  loading?: boolean;
  children?: ReactNode;
};

export const ProviderConfirmationDialog = ({ title, description, loading, action, cancel, children }: ConfirmationDialogProps) => {
  return (
    <AlertDialog open={true}>
      <AlertDialogContent className="max-w-[400px]">
        {children ? (
          children
        ) : (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>{title ?? ""}</AlertDialogTitle>
              {description ? <AlertDialogDescription>{description}</AlertDialogDescription> : null}
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-col gap-2 sm:flex-col">
              <AlertDialogCancel autoFocus className="w-full" disabled={loading} onClick={cancel?.onClick}>
                {cancel?.label ?? "Cancel"}
              </AlertDialogCancel>
              {action ? (
                <AlertDialogAction
                  className={cn(
                    buttonVariants({ variant: action.variant === "destructive" ? "destructive" : "default", size: "large" }),
                    "w-full",
                  )}
                  disabled={loading}
                  onClick={action.onClick}
                >
                  {loading ? <Loader /> : action.label}
                </AlertDialogAction>
              ) : null}
            </AlertDialogFooter>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
};
