import Link from "next/link";
import { Compass, User } from "lucide-react";
import { getUser } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const user = await getUser();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm supports-[backdrop-filter]:bg-white/60 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl group-hover:shadow-md group-hover:-translate-y-0.5 transition-all duration-200">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              College<span className="text-blue-600">Compass</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link href="/" className="px-4 py-2 text-sm font-semibold text-slate-600 rounded-full hover:bg-slate-50 hover:text-blue-600 transition-colors duration-200">
              Discover
            </Link>
            <Link href="/compare" className="px-4 py-2 text-sm font-semibold text-slate-600 rounded-full hover:bg-slate-50 hover:text-blue-600 transition-colors duration-200">
              Compare
            </Link>
            {user && (
              <Link href="/saved" className="px-4 py-2 text-sm font-semibold text-slate-600 rounded-full hover:bg-slate-50 hover:text-blue-600 transition-colors duration-200">
                My Dashboard
              </Link>
            )}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="hidden sm:block text-sm font-semibold text-slate-700">
                  Hi, {user.name.split(' ')[0]}
                </span>
                <LogoutButton />
              </div>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-full hover:bg-slate-50 transition-colors duration-200"
                >
                  <User className="w-4 h-4" />
                  Sign in
                </Link>
                <Link 
                  href="/signup" 
                  className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-[0.98] border border-transparent shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
