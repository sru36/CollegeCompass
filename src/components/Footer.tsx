import Link from "next/link";
import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="bg-slate-100 p-1.5 rounded-lg">
              <Compass className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">
              College<span className="text-blue-600">Compass</span>
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/compare" className="hover:text-blue-600 transition-colors">Compare Colleges</Link>
            <Link href="/saved" className="hover:text-blue-600 transition-colors">Saved Items</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
          &copy; {new Date().getFullYear()} CollegeCompass. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
