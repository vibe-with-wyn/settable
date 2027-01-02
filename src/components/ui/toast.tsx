"use client";

import { toast } from "sonner";
import * as React from "react";
import { X, CheckCircle2, AlertTriangle, Info, XCircle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as ToastPrimitives from "@radix-ui/react-toast";

import { cn } from "@/shared/lib/utils";

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 transition-all duration-300 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[492px]",
      className,
    )}
    ref={ref}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg p-4 duration-300 transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-all data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full shadow-3xl",

  {
    variants: {
      variant: {
        default: "bg-white text-black dark:bg-black-dark dark:text-white",
        black: "bg-black text-white",
        destructive: "destructive group border-danger-light border bg-white text-danger",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return <ToastPrimitives.Root className={cn(toastVariants({ variant }), className)} ref={ref} {...props} />;
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => <ToastPrimitives.Action className={cn("inline-block", className)} ref={ref} {...props} />);
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    className={cn(
      "text-foreground/50 hover:text-foreground absolute top-3.5 rounded-md p-1 transition-opacity focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600 ltr:right-3.5 rtl:left-3.5",
      className,
    )}
    ref={ref}
    toast-close=""
    {...props}
  >
    <X className="size-[18px]" />
  </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => <ToastPrimitives.Title className={cn("text-sm font-semibold", className)} ref={ref} {...props} />);
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastIcon = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => <ToastPrimitives.Title className={cn("size-5", className)} ref={ref} {...props} />);
ToastIcon.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    className={cn("text-xs/[18px] font-semibold text-gray dark:text-gray-600", className)}
    ref={ref}
    {...props}
  />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;

type ToastActionElement = React.ReactElement<typeof ToastAction>;

type BrandedToastVariant = "default" | "success" | "error" | "info" | "warning";

const variantStyles: Record<BrandedToastVariant, { icon: React.ReactNode; badge: string }> = {
  default: {
    icon: <Info className="h-3.5 w-3.5" strokeWidth={2.4} />,
    badge: "bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.2] dark:text-[#22A07B]",
  },
  success: {
    icon: <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.4} />,
    badge: "bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.2] dark:text-[#22A07B]",
  },
  error: {
    icon: <XCircle className="h-3.5 w-3.5" strokeWidth={2.4} />,
    badge: "bg-rose-500/[0.12] text-rose-600 dark:bg-rose-400/[0.18] dark:text-rose-400",
  },
  info: {
    icon: <Info className="h-3.5 w-3.5" strokeWidth={2.4} />,
    badge: "bg-[#1B7A5E]/[0.12] text-[#1B7A5E] dark:bg-[#22A07B]/[0.2] dark:text-[#22A07B]",
  },
  warning: {
    icon: <AlertTriangle className="h-3.5 w-3.5" strokeWidth={2.4} />,
    badge: "bg-amber-500/[0.14] text-amber-600 dark:bg-amber-400/[0.18] dark:text-amber-400",
  },
};

interface BrandedToastOptions {
  title: string;
  subtitle?: string;
  variant?: BrandedToastVariant;
}

const BrandedToastContent = ({ title, subtitle, variant = "default" }: BrandedToastOptions) => {
  const { icon, badge } = variantStyles[variant];

  return (
    <div className="mx-auto flex w-fit max-w-[min(420px,92vw)] items-center gap-2.5 rounded-full border border-black/[0.08] bg-white/95 py-2 pl-2.5 pr-4 text-[#111518] shadow-[0_8px_28px_rgba(16,24,40,0.14)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-[#161A1E]/95 dark:text-white dark:shadow-[0_12px_36px_rgba(0,0,0,0.7)]">
      <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full", badge)}>{icon}</span>
      <div className="min-w-0">
        <p className="whitespace-nowrap text-[13px] font-semibold leading-tight tracking-tight text-[#111518] dark:text-white">
          {title}
        </p>
        {subtitle && <p className="mt-0.5 text-[11px] leading-snug text-[#5C6670] dark:text-[#8E98A3]">{subtitle}</p>}
      </div>
    </div>
  );
};

function brandedToast(options: BrandedToastOptions) {
  toast.custom(() => <BrandedToastContent {...options} />, {
    className: "!border-0 !bg-transparent !p-0 !shadow-none !backdrop-blur-none",
  });
}

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastIcon,
  ToastAction,
  brandedToast,
};
