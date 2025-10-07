import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 cursor-pointer">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transform rotate-45"
                style={{ backgroundColor: "#63a29b" }}
              >
                <div className="w-4 h-4 bg-white rounded-sm transform -rotate-45"></div>
              </div>
              <span className="text-xl font-semibold text-gray-900">
                Insightful
              </span>
            </Link>

            {/* Navigation */}
            <nav className="flex items-center space-x-8">
              <Link
                to="/"
                className="text-gray-700 hover:text-gray-900 transition-colors font-medium cursor-pointer"
              >
                Articles
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <main className="flex-1">{children}</main>
    </div>
  );
}
