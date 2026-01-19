import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-muted/40 dark:bg-muted/20 border-t border-border shadow-inner">
      <div className="container mx-auto max-w-6xl px-4 py-6">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between gap-8">

          {/* BRAND */}
          <div className="max-w-sm">
            <h3 className="text-lg font-semibold text-primary">
              Ayush Kumar Choubey
            </h3>

            <div className="w-10 h-1 bg-primary rounded-full mt-2 mb-3" />

            <p className="text-muted-foreground text-sm leading-relaxed">
              B.Tech (AI & ML) student passionate about building real-world
              Machine Learning and AI solutions through clean, scalable code.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold mb-3 text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                ["Home", "#hero"],
                ["About", "#about"],
                ["Education", "#education"],
                ["Experience", "#experience"],
                ["Projects", "#projects"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONNECT (MICRO-POLISHED) */}
          <div>
            <h4 className="font-semibold mb-2 text-foreground">
              Connect
            </h4>

            <div className="flex gap-2">
              <a
                href="https://github.com/ayushchoubey62"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full border border-border bg-background/60 dark:bg-background/40
                           text-muted-foreground hover:text-primary hover:border-primary transition"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/ayush-choubey-b2a366281"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full border border-border bg-background/60 dark:bg-background/40
                           text-muted-foreground hover:text-primary hover:border-primary transition"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="mailto:ayushchoubey800@gmail.com"
                className="p-2 rounded-full border border-border bg-background/60 dark:bg-background/40
                           text-muted-foreground hover:text-primary hover:border-primary transition"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-5 border-t border-border/60" />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Ayush Kumar Choubey. All rights reserved.
          </p>

          <a
            href="#hero"
            className="flex items-center gap-2 mt-3 md:mt-0 hover:text-primary transition-colors"
          >
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};
