import SignupForm from "@/components/SignupForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | DevTinder",
  description: "Create your DevTinder developer account",
};

/**
 * Signup Page Route (/signup)
 * 
 * In Next.js App Router:
 * 1. File path `app/signup/page.tsx` maps automatically to `/signup`.
 * 2. Next.js supports zero-configuration file-system based routing.
 */
export default function SignupPage() {
  return (
    <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <SignupForm />
    </main>
  );
}
