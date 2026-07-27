import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center bg-gradient-to-br from-blue-100 to-white">

      <h1 className="text-6xl font-extrabold text-center">
        AI Resume Analyzer
      </h1>

      <p className="text-xl mt-6 text-gray-600 text-center max-w-2xl">
        Upload your resume, receive an ATS score, identify missing skills,
        and discover matching jobs instantly.
      </p>

      <div className="mt-10 flex gap-5">

        <Link
          to="/register"
          className="bg-blue-600 text-white px-7 py-3 rounded-xl"
        >
          Get Started
        </Link>

        <Link
          to="/login"
          className="border border-blue-600 text-blue-600 px-7 py-3 rounded-xl"
        >
          Login
        </Link>

      </div>

    </section>
  );
}