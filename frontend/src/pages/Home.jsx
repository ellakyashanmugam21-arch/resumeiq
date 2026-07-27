import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="text-center max-w-3xl px-6">

          <h1 className="text-6xl font-extrabold text-gray-900 mb-6">
            AI Resume Analyzer
          </h1>

          <p className="text-xl text-gray-600 mb-8">
            Upload your resume, receive an ATS score, identify missing skills,
            and discover job matches powered by AI.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg text-lg hover:bg-blue-50"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;