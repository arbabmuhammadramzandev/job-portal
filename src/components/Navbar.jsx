import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-105">
              <iconify-icon icon="solar:case-minimalistic-bold" width="18"></iconify-icon>
            </div>
            <span className="font-semibold text-lg tracking-tight text-gray-900">Job</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-gray-900 transition-colors">Find Jobs</Link>
            <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Companies</a>
            <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Salaries</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-3 py-2">
              Sign In
            </button>
            <button className="bg-black hover:bg-gray-800 text-white text-sm font-medium py-2 px-4 rounded-md shadow-sm transition-all hover:shadow-md active:scale-95 flex items-center gap-2">
              <iconify-icon icon="solar:pen-new-round-linear"></iconify-icon>
              Post a Job
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}