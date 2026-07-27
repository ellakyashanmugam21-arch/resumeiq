import { FileText, Brain, Briefcase } from "lucide-react";

export default function Features() {

  const cards = [
    {
      icon: <FileText size={40} />,
      title: "Resume Analysis",
      desc: "Upload PDF resumes for instant parsing."
    },
    {
      icon: <Brain size={40} />,
      title: "ATS Score",
      desc: "AI calculates how recruiter-friendly your resume is."
    },
    {
      icon: <Briefcase size={40} />,
      title: "Job Matching",
      desc: "Discover jobs matching your skills."
    }
  ];

  return (

    <section className="py-20 px-10">

      <h2 className="text-4xl font-bold text-center mb-12">
        Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {cards.map((card, index) => (

          <div
            key={index}
            className="shadow-lg rounded-xl p-8 text-center hover:scale-105 transition"
          >
            <div className="text-blue-600 mb-4 flex justify-center">
              {card.icon}
            </div>

            <h3 className="text-2xl font-semibold">
              {card.title}
            </h3>

            <p className="text-gray-600 mt-3">
              {card.desc}
            </p>

          </div>

        ))}

      </div>

    </section>

  );
}