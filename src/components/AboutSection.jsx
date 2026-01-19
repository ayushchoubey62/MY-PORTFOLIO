import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Machine Learning Engineer & AI Enthusiast
            </h3>

            <p className="text-muted-foreground">
              I am a motivated Machine Learning Engineer and B.Tech AIML student
              with hands-on experience in building end-to-end machine learning
              and deep learning solutions. I enjoy solving real-world problems
              using data-driven and AI-powered approaches.
            </p>

            <p className="text-muted-foreground">
              I have worked on projects such as crop disease detection and
              pneumonia detection using CNNs and transfer learning models.
              Currently, I am expanding my expertise through an ML internship
              and continuous learning in artificial intelligence and modern
              technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="https://drive.google.com/file/d/1I-J2-JbYHViI0lCkxDFJdQKVomNkmd7K/view?usp=drive_link"
                download
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* RIGHT CARDS */}
          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Machine Learning & Deep Learning
                  </h4>
                  <p className="text-muted-foreground">
                    Building ML and deep learning models using TensorFlow,
                    Keras, and Scikit-learn for real-world applications.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Computer Vision & AI Applications
                  </h4>
                  <p className="text-muted-foreground">
                    Developing AI-powered applications such as crop disease and
                    medical image analysis systems using OpenCV and CNNs.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Internship & Project Experience
                  </h4>
                  <p className="text-muted-foreground">
                    Experience working as an ML intern, building models,
                    optimizing performance, and delivering end-to-end AI
                    solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* END RIGHT */}
        </div>
      </div>
    </section>
  );
};
