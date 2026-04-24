import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 text-center fade-in">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 text-gray-400">
        <iconify-icon icon="solar:ghost-linear" width="32"></iconify-icon>
      </div>
      <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-2">Page not found</h1>
      <p className="text-gray-500 mb-8 max-w-sm">Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.</p>
      <Link 
        to="/" 
        className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors shadow-sm"
      >
        Go back home
      </Link>
    </div>
  );
}