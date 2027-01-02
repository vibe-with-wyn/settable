import { Skeleton } from "@/components/ui/skeleton";

/** Reusable Apple HIG / SmartGym grouped skeleton card wrapper */
function SkeletonCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[24px] border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#121417] ${className}`}
    >
      {children}
    </div>
  );
}

/** Default shell-aware page skeleton (keeps Header & BottomNavigation intact) */
export function AppPageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-8">
      <div className="space-y-2">
        <Skeleton className="h-8 w-44" rounded="rounded-xl" />
        <Skeleton className="h-4 w-72 max-w-full" rounded="rounded-lg" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard className="flex min-h-[132px] flex-col items-center justify-center gap-3 p-4" key={i}>
            <Skeleton className="h-12 w-12" rounded="rounded-2xl" />
            <Skeleton className="h-3.5 w-20" rounded="rounded-md" />
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

/** Nutrition page skeleton matching Calorie hero, 3-up Macros, Meal Tabs & Logged Meals */
export function NutritionPageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-5 py-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-8 w-36" rounded="rounded-xl" />
          <Skeleton className="h-3.5 w-56" rounded="rounded-lg" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-[42px] w-40" rounded="rounded-full" />
          <Skeleton className="h-[42px] w-24" rounded="rounded-full" />
        </div>
      </div>

      <SkeletonCard>
        <div className="mb-4 flex items-baseline justify-between">
          <Skeleton className="h-10 w-40" rounded="rounded-xl" />
          <Skeleton className="h-6 w-20" rounded="rounded-full" />
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {[0, 1, 2].map((i) => (
            <div className="rounded-2xl bg-[#F2F4F7] p-3 dark:bg-black" key={i}>
              <Skeleton className="h-3.5 w-16" rounded="rounded-md" />
              <Skeleton className="mt-2.5 h-1.5 w-full" rounded="rounded-full" />
            </div>
          ))}
        </div>
      </SkeletonCard>

      <SkeletonCard className="space-y-4">
        <Skeleton className="h-10 w-full" rounded="rounded-xl" />
        <div className="flex gap-2">
          <Skeleton className="h-11 flex-1" rounded="rounded-xl" />
          <Skeleton className="h-11 w-24" rounded="rounded-xl" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-11 flex-1" rounded="rounded-xl" />
          <Skeleton className="h-11 w-24" rounded="rounded-xl" />
        </div>
      </SkeletonCard>

      <SkeletonCard className="space-y-3">
        <Skeleton className="h-4 w-32" rounded="rounded-md" />
        {[0, 1, 2].map((i) => (
          <div className="flex items-center justify-between py-2" key={i}>
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-44" rounded="rounded-md" />
              <Skeleton className="h-3 w-32" rounded="rounded-md" />
            </div>
            <Skeleton className="h-8 w-8" rounded="rounded-lg" />
          </div>
        ))}
      </SkeletonCard>
    </div>
  );
}

/** Statistics page skeleton matching control bar + 3 chart cards */
export function StatisticsPageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <div className="space-y-2">
        <Skeleton className="h-8 w-36" rounded="rounded-xl" />
        <Skeleton className="h-4 w-72 max-w-full" rounded="rounded-lg" />
      </div>
      <SkeletonCard className="flex flex-wrap items-center justify-between gap-3 p-4">
        <Skeleton className="h-10 w-40" rounded="rounded-full" />
        <Skeleton className="h-10 w-48" rounded="rounded-full" />
      </SkeletonCard>
      {[0, 1, 2].map((i) => (
        <SkeletonCard className="space-y-4" key={i}>
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-40" rounded="rounded-lg" />
            <Skeleton className="h-4 w-16" rounded="rounded-md" />
          </div>
          <Skeleton className="h-56 w-full" rounded="rounded-2xl" />
        </SkeletonCard>
      ))}
    </div>
  );
}

/** Tools hub skeleton matching Calculators 4-row index + 2 Connected trackers */
export function ToolsPageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-8 py-6 sm:py-10">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" rounded="rounded-xl" />
        <Skeleton className="h-4 w-80 max-w-full" rounded="rounded-lg" />
      </div>

      {/* Calculators hairline-divided list */}
      <div className="space-y-3">
        <Skeleton className="h-3.5 w-20" rounded="rounded-md" />
        <div className="divide-y divide-black/[0.06] overflow-hidden rounded-[24px] border border-black/[0.06] bg-white dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#121417]">
          {[0, 1, 2, 3].map((i) => (
            <div className="flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5" key={i}>
              <Skeleton className="h-10 w-10 shrink-0" rounded="rounded-xl" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-36" rounded="rounded-md" />
                  <Skeleton className="h-5 w-16" rounded="rounded-full" />
                </div>
                <Skeleton className="h-3.5 w-72 max-w-full" rounded="rounded-md" />
              </div>
              <Skeleton className="h-4 w-4 shrink-0" rounded="rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Connected trackers 2-column row */}
      <div className="space-y-3">
        <Skeleton className="h-3.5 w-32" rounded="rounded-md" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <SkeletonCard className="flex items-start gap-3.5 p-5" key={i}>
              <Skeleton className="h-10 w-10 shrink-0" rounded="rounded-xl" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-40" rounded="rounded-md" />
                <Skeleton className="h-3 w-full" rounded="rounded-md" />
                <Skeleton className="h-3 w-4/5" rounded="rounded-md" />
              </div>
            </SkeletonCard>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Calorie Calculator Hub skeleton matching 5-row formula list + comparison bar */
export function CalorieHubSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <div className="space-y-3">
        <Skeleton className="h-3.5 w-24" rounded="rounded-md" />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-8 w-64 max-w-full" rounded="rounded-xl" />
            <Skeleton className="h-4 w-80 max-w-full" rounded="rounded-lg" />
          </div>
          <Skeleton className="h-9 w-32" rounded="rounded-full" />
        </div>
      </div>

      <div className="divide-y divide-black/[0.06] overflow-hidden rounded-[24px] border border-black/[0.06] bg-white dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#121417]">
        {[0, 1, 2, 3, 4].map((i) => (
          <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5" key={i}>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-48" rounded="rounded-md" />
                <Skeleton className="h-5 w-12" rounded="rounded-full" />
              </div>
              <Skeleton className="h-3.5 w-full max-w-md" rounded="rounded-md" />
            </div>
            <div className="flex items-center gap-3">
              <div className="space-y-1.5 text-right">
                <Skeleton className="ml-auto h-3.5 w-20" rounded="rounded-md" />
                <Skeleton className="ml-auto h-3 w-24" rounded="rounded-md" />
              </div>
              <Skeleton className="h-4 w-4 shrink-0" rounded="rounded-full" />
            </div>
          </div>
        ))}
      </div>

      <Skeleton className="h-[72px] w-full" rounded="rounded-[22px]" />
    </div>
  );
}

/** 2-column split skeleton matching BMI, Peptide, and Calorie formula calculators */
export function ToolCalculatorSplitSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-24" rounded="rounded-md" />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-8 w-56 max-w-full" rounded="rounded-xl" />
            <Skeleton className="h-4 w-80 max-w-full" rounded="rounded-lg" />
          </div>
          <Skeleton className="h-9 w-32" rounded="rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <SkeletonCard className="space-y-5 p-6 lg:col-span-6">
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
          {[0, 1, 2].map((i) => (
            <div className="space-y-2" key={i}>
              <Skeleton className="h-3.5 w-24" rounded="rounded-md" />
              <Skeleton className="h-11 w-full" rounded="rounded-xl" />
            </div>
          ))}
        </SkeletonCard>

        <SkeletonCard className="space-y-5 p-6 lg:col-span-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-20" rounded="rounded-md" />
              <Skeleton className="h-12 w-32" rounded="rounded-xl" />
            </div>
            <Skeleton className="h-12 w-24" rounded="rounded-xl" />
          </div>
          <Skeleton className="h-3 w-full" rounded="rounded-full" />
          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map((i) => (
              <div className="space-y-2 rounded-xl bg-[#F2F4F7] p-3.5 dark:bg-black/50" key={i}>
                <Skeleton className="h-3 w-20" rounded="rounded-md" />
                <Skeleton className="h-5 w-28" rounded="rounded-md" />
              </div>
            ))}
          </div>
          <Skeleton className="h-10 w-full" rounded="rounded-xl" />
        </SkeletonCard>
      </div>
    </div>
  );
}

/** Heart Rate Zones skeleton matching Age + Max HR cards and 5-zone stack */
export function HeartRateZonesSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-24" rounded="rounded-md" />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-8 w-52 max-w-full" rounded="rounded-xl" />
            <Skeleton className="h-4 w-80 max-w-full" rounded="rounded-lg" />
          </div>
          <Skeleton className="h-9 w-36" rounded="rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <SkeletonCard className="space-y-4 p-6 md:col-span-7">
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-20" rounded="rounded-md" />
            <Skeleton className="h-8 w-12" rounded="rounded-lg" />
          </div>
          <Skeleton className="h-2.5 w-full" rounded="rounded-full" />
        </SkeletonCard>
        <SkeletonCard className="space-y-4 p-6 md:col-span-5">
          <Skeleton className="h-3.5 w-36" rounded="rounded-md" />
          <Skeleton className="h-11 w-28" rounded="rounded-xl" />
        </SkeletonCard>
      </div>

      <SkeletonCard className="space-y-4 p-6">
        <Skeleton className="h-5 w-44" rounded="rounded-md" />
        <Skeleton className="h-3.5 w-full" rounded="rounded-full" />
        <div className="space-y-3 pt-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <div className="flex items-center justify-between rounded-2xl bg-[#F2F4F7] p-4 dark:bg-black/50" key={i}>
              <div className="flex items-center gap-3">
                <Skeleton className="h-9 w-9 shrink-0" rounded="rounded-xl" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-32" rounded="rounded-md" />
                  <Skeleton className="h-3 w-52 max-w-full" rounded="rounded-md" />
                </div>
              </div>
              <Skeleton className="h-6 w-20 shrink-0" rounded="rounded-md" />
            </div>
          ))}
        </div>
      </SkeletonCard>
    </div>
  );
}

/** Programs page skeleton */
export function ProgramsPageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" rounded="rounded-xl" />
        <Skeleton className="h-4 w-80 max-w-full" rounded="rounded-lg" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonCard className="space-y-4 p-6" key={i}>
            <Skeleton className="h-36 w-full" rounded="rounded-2xl" />
            <Skeleton className="h-5 w-48" rounded="rounded-lg" />
            <Skeleton className="h-3.5 w-full" rounded="rounded-md" />
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

/** Profile page skeleton matching KPI strip + Heatmap + History */
export function ProfilePageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" rounded="rounded-xl" />
          <Skeleton className="h-3.5 w-64" rounded="rounded-md" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-28" rounded="rounded-full" />
          <Skeleton className="h-10 w-32" rounded="rounded-full" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <SkeletonCard className="space-y-3 p-4" key={i}>
            <Skeleton className="h-3.5 w-20" rounded="rounded-md" />
            <Skeleton className="h-9 w-16" rounded="rounded-lg" />
          </SkeletonCard>
        ))}
      </div>
      <SkeletonCard className="space-y-4 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2.5">
            <Skeleton className="h-5 w-20" rounded="rounded-md" />
            <Skeleton className="h-3.5 w-20" rounded="rounded" />
          </div>
          <Skeleton className="h-3.5 w-32" rounded="rounded-md" />
        </div>
        <Skeleton className="h-32 w-full" rounded="rounded-xl" />
      </SkeletonCard>
      <SkeletonCard className="space-y-4 sm:p-6">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-36" rounded="rounded-md" />
          <Skeleton className="h-5 w-6" rounded="rounded-full" />
        </div>
        <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
          {[0, 1, 2].map((i) => (
            <div className="flex items-center justify-between gap-4 py-4 first:pt-2 last:pb-1" key={i}>
              <div className="flex items-start gap-3.5">
                <Skeleton className="h-12 w-12 shrink-0" rounded="rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-36" rounded="rounded-md" />
                  <Skeleton className="h-3 w-48" rounded="rounded" />
                  <div className="flex gap-1.5">
                    <Skeleton className="h-6 w-28" rounded="rounded-lg" />
                    <Skeleton className="h-6 w-24" rounded="rounded-lg" />
                  </div>
                </div>
              </div>
              <div className="flex gap-1.5">
                <Skeleton className="h-9 w-9" rounded="rounded-full" />
                <Skeleton className="h-9 w-9" rounded="rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </SkeletonCard>
    </div>
  );
}

/** Pricing page skeleton */
export function PricingPageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-4xl space-y-6 py-6 sm:py-10">
      <div className="space-y-2 text-left">
        <Skeleton className="h-9 w-80 max-w-full" rounded="rounded-xl" />
        <Skeleton className="h-4 w-96 max-w-full" rounded="rounded-lg" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1].map((i) => (
          <SkeletonCard className="space-y-5 p-7" key={i}>
            <Skeleton className="h-6 w-32" rounded="rounded-full" />
            <Skeleton className="h-12 w-36" rounded="rounded-xl" />
            <div className="space-y-2.5">
              {[0, 1, 2, 3, 4].map((j) => (
                <Skeleton className="h-4 w-full" key={j} rounded="rounded-md" />
              ))}
            </div>
            <Skeleton className="h-12 w-full" rounded="rounded-full" />
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

/** Inline Exercise List skeleton (Step 3 of Workout Builder) */
export function ExerciseListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      aria-busy="true"
      className="mx-auto w-full max-w-3xl overflow-hidden rounded-[22px] border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#121417]"
    >
      {Array.from({ length: rows }).map((_, i) => (
        <div
          className="flex items-center gap-3 border-b border-black/[0.06] px-4 py-3.5 last:border-b-0 dark:border-white/[0.07]"
          key={i}
        >
          <Skeleton className="h-5 w-4 shrink-0" rounded="rounded" />
          <Skeleton className="h-10 w-10 shrink-0" rounded="rounded-xl" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <Skeleton className="h-4 w-44 max-w-full" rounded="rounded-md" />
            <Skeleton className="h-3 w-24" rounded="rounded-md" />
          </div>
          <Skeleton className="h-9 w-20 shrink-0" rounded="rounded-full" />
        </div>
      ))}
    </div>
  );
}

function AuthSkeletonShell({ children, embedded = false }: { children: React.ReactNode; embedded?: boolean }) {
  if (embedded) {
    return (
      <div aria-busy="true" className="mx-auto w-full max-w-[368px]">
        {children}
      </div>
    );
  }
  return (
    <div aria-busy="true" className="flex w-full flex-1 flex-col items-center justify-center py-3 sm:py-4">
      <div className="mx-auto w-full max-w-[368px]">{children}</div>
    </div>
  );
}

/** Borderless Sign In skeleton matching CredentialsLoginForm */
export function AuthSignInSkeleton({ embedded = false }: { embedded?: boolean }) {
  return (
    <AuthSkeletonShell embedded={embedded}>
      <div className="mb-5 space-y-2">
        <Skeleton className="h-7 w-56 max-w-full" rounded="rounded-lg" />
        <Skeleton className="h-4 w-64 max-w-full" rounded="rounded-md" />
      </div>

      <div className="space-y-3.5">
        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-12" rounded="rounded" />
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-3.5 w-16" rounded="rounded" />
            <Skeleton className="h-3 w-24" rounded="rounded" />
          </div>
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
        </div>

        <Skeleton className="mt-1 h-11 w-full" rounded="rounded-full" />
      </div>

      <div className="my-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
        <Skeleton className="h-3 w-5" rounded="rounded" />
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
      </div>

      <Skeleton className="h-11 w-full" rounded="rounded-full" />

      <div className="mt-4 flex justify-center">
        <Skeleton className="h-3.5 w-44" rounded="rounded-md" />
      </div>
    </AuthSkeletonShell>
  );
}

/** Borderless Sign Up skeleton matching SignUpForm (2-col name, email, password, privacy checkbox) */
export function AuthSignUpSkeleton({ embedded = false }: { embedded?: boolean }) {
  return (
    <AuthSkeletonShell embedded={embedded}>
      <div className="mb-3.5 space-y-1.5">
        <Skeleton className="h-7 w-48 max-w-full" rounded="rounded-lg" />
        <Skeleton className="h-3.5 w-72 max-w-full" rounded="rounded-md" />
      </div>

      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-3">
          {[0, 1].map((i) => (
            <div className="space-y-1.5" key={i}>
              <Skeleton className="h-3.5 w-16" rounded="rounded" />
              <Skeleton className="h-11 w-full" rounded="rounded-xl" />
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-12" rounded="rounded" />
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
        </div>

        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-16" rounded="rounded" />
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
        </div>

        <div className="flex items-center gap-2.5 pt-0.5">
          <Skeleton className="h-[18px] w-[18px] shrink-0" rounded="rounded-[5.5px]" />
          <Skeleton className="h-3.5 w-56 max-w-full" rounded="rounded" />
        </div>

        <Skeleton className="mt-1 h-11 w-full" rounded="rounded-full" />
      </div>

      <div className="my-3 flex items-center gap-3">
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
        <Skeleton className="h-3 w-5" rounded="rounded" />
        <div className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.09]" />
      </div>

      <Skeleton className="h-11 w-full" rounded="rounded-full" />

      <div className="mt-3 flex justify-center">
        <Skeleton className="h-3.5 w-44" rounded="rounded-md" />
      </div>
    </AuthSkeletonShell>
  );
}

/** Borderless Forgot Password skeleton matching ForgotPasswordForm */
export function AuthForgotPasswordSkeleton({ embedded = false }: { embedded?: boolean }) {
  return (
    <AuthSkeletonShell embedded={embedded}>
      <div className="mb-5 space-y-2">
        <Skeleton className="h-7 w-44 max-w-full" rounded="rounded-lg" />
        <Skeleton className="h-4 w-64 max-w-full" rounded="rounded-md" />
      </div>

      <div className="space-y-3.5">
        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-12" rounded="rounded" />
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
        </div>
        <Skeleton className="mt-1 h-11 w-full" rounded="rounded-full" />
      </div>

      <div className="mt-4 flex justify-center">
        <Skeleton className="h-3.5 w-28" rounded="rounded-md" />
      </div>
    </AuthSkeletonShell>
  );
}

/** Borderless Reset Password skeleton matching ResetPasswordForm */
export function AuthResetPasswordSkeleton({ embedded = false }: { embedded?: boolean }) {
  return (
    <AuthSkeletonShell embedded={embedded}>
      <div className="mb-5 space-y-2">
        <Skeleton className="h-7 w-44 max-w-full" rounded="rounded-lg" />
        <Skeleton className="h-4 w-60 max-w-full" rounded="rounded-md" />
      </div>

      <div className="space-y-3.5">
        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-24" rounded="rounded" />
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
          <Skeleton className="h-1.5 w-full" rounded="rounded-full" />
        </div>

        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-28" rounded="rounded" />
          <Skeleton className="h-11 w-full" rounded="rounded-xl" />
        </div>

        <Skeleton className="mt-1 h-11 w-full" rounded="rounded-full" />
      </div>
    </AuthSkeletonShell>
  );
}
