import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white shadow">

      <Link
        to="/"
        className="text-3xl font-bold text-blue-600"
      >
        ResumeIQ
      </Link>

      <div className="space-x-4">

        <Link
          to="/login"
          className="text-gray-700 hover:text-blue-600"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Register
        </Link>

      </div>

    </nav>
  );
}