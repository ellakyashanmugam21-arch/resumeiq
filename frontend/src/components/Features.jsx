import { FileText, Brain, Target, BarChart3 } from "lucide-react";

const features = [
  {
    icon: <FileText size={40} />,
    title: "Resume Upload",
    desc: "Upload and manage multiple resume versions."
  },
  {
    icon: <Brain size={40} />,
    title: "AI Analysis",
    desc: "Analyze your resume and identify strengths."
  },
  {
    icon: <Target size={40} />,
    title: "Job Matching",
    desc: "Compare your resume with job descriptions."
  },
  {
    icon: <BarChart3 size={40} />,
    title: "Analytics",
    desc: "Track your resume score and improvements."
  }
];

export default function Features() {
  return (
    <section className="py-24 px-10">
      <h2 className="text-4xl font-bold text-center mb-16">
        Features
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {features.map((item) => (
          <div
            key={item.title}
            className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <div className="text-cyan-400 mb-5">
              {item.icon}
            </div>

            <h3 className="text-xl font-bold mb-3">
              {item.title}
            </h3>

            <p className="text-gray-400">
              {item.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}