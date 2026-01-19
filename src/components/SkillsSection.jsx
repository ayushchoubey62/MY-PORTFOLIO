import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Code,
  Globe,
  Brain,
  Cpu,
  Eye,
  Wrench,
} from "lucide-react";

const skills = [
  // Programming
  { name: "Python", level: 90, category: "programming" },
  { name: "JavaScript", level: 70, category: "programming" },

  // Web Development
  { name: "HTML & CSS", level: 70, category: "web" },
  { name: "JavaScript (Web)", level: 70, category: "web" },
  { name: "React.js", level: 65, category: "web" },

  // Machine Learning
  { name: "Machine Learning", level: 85, category: "ml" },
  { name: "Scikit-learn", level: 85, category: "ml" },
  { name: "Feature Engineering", level: 80, category: "ml" },
  { name: "Model Evaluation", level: 80, category: "ml" },

  // Deep Learning
  { name: "Deep Learning", level: 85, category: "dl" },
  { name: "TensorFlow", level: 85, category: "dl" },
  { name: "Keras", level: 85, category: "dl" },
  { name: "CNNs", level: 80, category: "dl" },
  { name: "Transfer Learning", level: 75, category: "dl" },

  // Computer Vision
  { name: "OpenCV", level: 80, category: "cv" },
  { name: "Image Preprocessing", level: 80, category: "cv" },

  // Tools & Frameworks
  { name: "Flask", level: 75, category: "tools" },
  { name: "Git & GitHub", level: 80, category: "tools" },
];

const categories = [
  "all",
  "programming",
  "web",
  "ml",
  "dl",
  "cv",
  "tools",
];

const categoryLabels = {
  all: "All",
  programming: "Programming",
  web: "Web Development",
  ml: "Machine Learning",
  dl: "Deep Learning",
  cv: "Computer Vision",
  tools: "Tools & Frameworks",
};

const categoryIcons = {
  programming: Code,
  web: Globe,
  ml: Brain,
  dl: Cpu,
  cv: Eye,
  tools: Wrench,
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => {
            const Icon = categoryIcons[skill.category];

            return (
              <div
                key={skill.name}
                className="bg-card p-6 rounded-lg shadow-xs card-hover"
              >
                {/* SKILL HEADER */}
                <div className="flex items-center gap-3 mb-4">
                  {Icon && (
                    <Icon className="h-5 w-5 text-primary" />
                  )}
                  <h3 className="font-semibold text-lg">
                    {skill.name}
                  </h3>
                </div>

                {/* PROGRESS BAR */}
                <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                {/* PERCENTAGE */}
                <div className="text-right mt-1">
                  <span className="text-sm text-muted-foreground">
                    {skill.level}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
