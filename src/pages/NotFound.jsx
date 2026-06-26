import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-8xl font-bold text-brand-500">404</p>
        <h1 className="text-2xl font-bold text-white mt-4">Page not found</h1>
        <p className="text-gray-500 mt-2 text-sm">This page doesn't exist or was moved.</p>
        <Link to="/dashboard" className="btn-primary inline-block mt-6 text-sm">Go to dashboard</Link>
      </div>
    </div>
  );
}
