import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "CropDoctorAI System",
    description:
      "A full-stack Hybrid PWA using Flask and TensorFlow.js for online/offline disease detection of 38 crop classes. Features 'Dr. Crop' (Groq/Llama-3) for multilingual agronomy advice and a real-time Weather Risk Analysis engine.",
    image: "/projects/project1.jpg",
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask", "TensorFlow.js", "SQLite", "Groq API"],
    demoUrl: "#",
    githubUrl: "https://github.com/ayushchoubey62/CropDoctorAI",
  },
  {
    id: 2,
    title: "Pneumonia Detection Web Application",
    description:
      "A deep learning web application that detects pneumonia from chest X-ray images using a fine-tuned MobileNetV2 model with prediction history and PDF report export.",
    image: "/projects/project2.jpg",
    tags: ["TensorFlow", "Keras", "Flask", "OpenCV", "HTML", "CSS"],
    demoUrl: "#",
    githubUrl: "https://github.com/ayushchoubey62/pneumonia-detection-app",
  },
  {
    id: 3,
    title: "Machine Learning Internship Projects",
    description:
      "Worked on multiple machine learning classification and prediction tasks involving data cleaning, feature engineering, model training, and performance optimization during ML internship.",
    image: "/projects/project3.jpg",
    tags: ["Python", "Scikit-learn", "Machine Learning"],
    demoUrl: "#",
    githubUrl: "https://github.com/ayushchoubey62",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my key machine learning and deep learning projects,
          focused on real-world applications in agriculture and healthcare.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex space-x-4">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noreferrer"
            href="https://github.com/ayushchoubey62"
          >
            View More on GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
