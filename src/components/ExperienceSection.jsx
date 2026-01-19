import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Machine Learning Intern",
    company: "Unified Mentor",
    duration: "Aug 2025 – Dec 2025",
    points: [
      "Built machine learning models for classification and prediction tasks.",
      "Performed data cleaning, feature engineering, and model optimization.",
      "Developed deep learning pipelines using TensorFlow and Keras.",
      "Worked on real-world datasets to improve model accuracy and performance.",
    ],
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Professional <span className="text-primary">Experience</span>
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
                  <p className="text-muted-foreground font-medium">
                    {exp.company}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Calendar size={16} />
                    {exp.duration}
                  </div>

                  <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
