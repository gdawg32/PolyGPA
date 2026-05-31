import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <h1 className="text-7xl font-bold mb-4">404</h1>

        <h2 className="text-2xl font-semibold mb-3">
          Page not found
        </h2>

        <p className="text-gray-500 mb-8">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 rounded-xl bg-violet-600 text-white hover:bg-violet-700 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}