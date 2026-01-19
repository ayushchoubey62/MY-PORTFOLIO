import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    institution: "COER University, Roorkee, Uttarakhand",
    duration: "2023 – 2027",
    description:
      "Specializing in Artificial Intelligence and Machine Learning with coursework and projects in machine learning, deep learning, computer vision, and AI-based application development.",
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "Oriental Public School, Ambikapur, Chhattisgarh",
    duration: "2020 – 2022",
    description:
      "Completed senior secondary education with a focus on Mathematics and Computer Science.",
  },
  {
    degree: "Secondary (Class X)",
    institution: "Oriental Public School, Ambikapur, Chhattisgarh",
    duration: "2018 – 2020",
    description:
      "Completed secondary education with a strong academic foundation.",
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Education <span className="text-primary">Details</span>
        </h2>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="gradient-border p-6 bg-card card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h3 className="text-xl font-semibold">{edu.degree}</h3>
                  <p className="text-muted-foreground font-medium">
                    {edu.institution}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Calendar size={16} />
                    {edu.duration}
                  </div>

                  <p className="text-muted-foreground mt-3">
                    {edu.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
