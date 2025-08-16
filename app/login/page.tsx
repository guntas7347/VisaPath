import Link from "next/link";
import { Plane, ArrowRight } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-200">
      <header className="sticky top-0 z-50 w-full border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold text-white"
          >
            <Plane className="h-7 w-7 text-indigo-400" />
            <span>VisaPath</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors hover:text-white h-10 px-4 py-2"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="relative bg-gray-800/50 border border-gray-700/50 rounded-xl shadow-2xl shadow-indigo-900/50 p-8">
            <div className="absolute-no -inset-0.5 bg-gradient-to-r from-indigo-700 to-purple-600 rounded-xl blur opacity-10"></div>
            <div className="relative text-center mb-8">
              <h1 className="text-4xl font-bold text-white">
                Access Your Dashboard
              </h1>
              <p className="text-gray-400 mt-2">
                Welcome back, future globetrotter.
              </p>
            </div>
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-400 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="flex h-12 w-full rounded-md border border-gray-600 bg-gray-900/50 px-4 py-2 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-400"
                  >
                    Password
                  </label>
                  <Link
                    href="#"
                    className="text-sm text-indigo-400 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="flex h-12 w-full rounded-md border border-gray-600 bg-gray-900/50 px-4 py-2 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors bg-indigo-600 text-white hover:bg-indigo-700 h-12 px-6 w-full shadow-lg shadow-indigo-600/30"
              >
                Login <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </form>
            <div className="mt-8 text-center text-sm">
              <p className="text-gray-500">
                Don't have an account?{" "}
                <Link
                  href="/#contact"
                  className="font-semibold text-indigo-400 hover:underline"
                >
                  Contact Us
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
