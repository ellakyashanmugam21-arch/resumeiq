import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="text-center py-24 px-6">

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl font-extrabold"
      >
        Analyze.
        <span className="text-cyan-400"> Improve.</span>
        <br />
        Get Hired.
      </motion.h1>

      <p className="text-gray-400 mt-8 text-xl max-w-3xl mx-auto">
        Upload your resume, analyze your skills, compare with job
        descriptions, and improve your chances of getting hired.
      </p>

      <div className="mt-10 space-x-5">
        <button className="bg-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-600">
          Get Started
        </button>

        <button className="border border-cyan-400 px-8 py-4 rounded-xl">
          View Demo
        </button>
      </div>
    </section>
  );
}