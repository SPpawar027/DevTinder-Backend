import Link from "next/link";

/**
 * Navbar Component
 * 
 * Demonstrates:
 * 1. Next.js <Link> component for fast client-side navigation without full page reloads.
 * 2. Responsive navigation with Tailwind CSS utility classes.
 */
export default function Navbar() {
  return (
    <header className="w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80 sticky top-0 z-50 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link 
          href="/" 
          className="flex items-center gap-2 group transition-transform hover:scale-[1.02]"
        >
          {/* Flame Icon */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 flex items-center justify-center text-white shadow-md shadow-rose-500/20 group-hover:shadow-rose-500/40 transition-shadow">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-6 h-6"
            >
              <path 
                fillRule="evenodd" 
                d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.177A7.547 7.547 0 0 1 6.6 11.05a.75.75 0 0 0-.897.897A7.5 7.5 0 1 0 19.5 12c0-.853-.142-1.672-.404-2.436a.75.75 0 0 0-.957-.468 7.564 7.564 0 0 1-5.176-6.81z" 
                clipRule="evenodd" 
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 bg-clip-text text-transparent">
              DevTinder
            </span>
            <span className="text-[10px] -mt-1 font-medium text-zinc-400 tracking-wider uppercase">
              Match • Connect • Code
            </span>
          </div>
        </Link>

        {/* Quick Route Switcher Links */}
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 rounded-lg shadow-sm hover:shadow-md hover:shadow-rose-500/20 transition-all duration-200"
          >
            Create Account
          </Link>
        </nav>
      </div>
    </header>
  );
}
