"use client";

import { useState } from "react";
import LoginForm from "@/components/LoginForm";
import SignupForm from "@/components/SignupForm";

/**
 * Main Home Page (/)
 * 
 * FEATURES:
 * 1. Interactive Tab Switcher: Easily toggle between Login and Sign Up views directly on the homepage.
 * 2. Background decorative elements & gradients for modern DevTinder aesthetics.
 * 3. Learning callouts showing how React client-side tab switching works.
 */
export default function Home() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  return (
    <main className="flex-1 relative flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative gradient glowing backgrounds */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-rose-500/15 via-pink-500/15 to-amber-500/15 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="w-full max-w-xl flex flex-col items-center">
        {/* Tab Switcher */}
        <div className="mb-6 p-1.5 bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 rounded-2xl flex items-center shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab("login")}
            className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === "login"
                ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("signup")}
            className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === "signup"
                ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Tab Content Rendering */}
        <div className="w-full transition-all duration-300">
          {activeTab === "login" ? <LoginForm /> : <SignupForm />}
        </div>
      </div>
    </main>
  );
}
