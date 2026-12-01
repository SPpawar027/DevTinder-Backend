import LoginForm from "@/components/LoginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | DevTinder",
  description: "Sign in to your DevTinder account",
};

/**
 * Login Page Route (/login)
 * 
 * In Next.js App Router:
 * 1. Any file named `page.tsx` inside a folder becomes a route (e.g. app/login/page.tsx -> /login).
 * 2. This page is a Server Component, which allows setting static metadata for SEO.
 * 3. It renders our interactive Client Component <LoginForm />.
 */
export default function LoginPage() {
  return (
    <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <LoginForm />
    </main>
  );
}
