import { SignUpForm } from "@/features/auth/signup/ui/signup-form";

export const metadata = {
  title: "Sign Up - Settable",
  description: "Create your Settable account to sync workouts and nutrition.",
};

export default async function AuthSignUpPage() {
  return <SignUpForm />;
}