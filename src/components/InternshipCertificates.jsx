import {
  Briefcase,
  FileText,
  ExternalLink,
  Download,
} from "lucide-react";

export const InternshipCertificates = () => {
  return (
    <section id="internship" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        {/* SECTION HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Internship & <span className="text-primary">Certificates</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Verified internship experience and achievement certificates.
        </p>

        <div className="space-y-10">
          {/* INTERNSHIP DETAILS */}
          <div className="bg-card p-6 rounded-lg shadow-xs">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  Machine Learning Intern
                </h3>
                <p className="text-muted-foreground font-medium">
                  Unified Mentor
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Aug 2025 – Dec 2025
                </p>
              </div>
            </div>
          </div>

          {/* CERTIFICATE CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* OFFER LETTER */}
            <div className="bg-card p-6 rounded-lg shadow-xs card-hover">
              <div className="flex items-start gap-4">
                <FileText className="h-6 w-6 text-primary" />

                <div className="flex-1">
                  <h4 className="font-semibold text-lg">
                    Internship Offer Letter
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Official offer letter from Unified Mentor
                  </p>

                  <div className="flex gap-4">
                    <a
                      href="/certificates/unified-mentor-offer-letter.jpg"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline"
                    >
                      <ExternalLink size={16} /> View
                    </a>

                    <a
                      href="/certificates/unified-mentor-offer-letter.jpg"
                      download
                      className="flex items-center gap-2 text-primary hover:underline"
                    >
                      <Download size={16} /> Download
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* INTERNSHIP CERTIFICATE */}
            <div className="bg-card p-6 rounded-lg shadow-xs card-hover">
              <div className="flex items-start gap-4">
                <FileText className="h-6 w-6 text-primary" />

                <div className="flex-1">
                  <h4 className="font-semibold text-lg">
                    Internship Completion Certificate
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Certificate of successful internship completion
                  </p>

                  <div className="flex gap-4">
                    <a
                      href="/certificates/internship-certificate.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline"
                    >
                      <ExternalLink size={16} /> View
                    </a>

                    <a
                      href="/certificates/internship-certificate.pdf"
                      download
                      className="flex items-center gap-2 text-primary hover:underline"
                    >
                      <Download size={16} /> Download
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* PARADOX 2.0 HACKATHON CERTIFICATE */}
            <div className="bg-card p-6 rounded-lg shadow-xs card-hover md:col-span-2">
              <div className="flex items-start gap-4">
                <FileText className="h-6 w-6 text-primary" />

                <div className="flex-1">
                  <h4 className="font-semibold text-lg">
                    Paradox 2.0 – National Innovation Hackathon
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Certificate of Participation • TechXNinjas (3-Month National-Level Hackathon)
                  </p>

                  <div className="flex gap-4">
                    <a
                      href="/certificates/paranox-2.0-certificate.jpg"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline"
                    >
                      <ExternalLink size={16} /> View
                    </a>

                    <a
                      href="/certificates/paranox-2.0-certificate.jpg"
                      download
                      className="flex items-center gap-2 text-primary hover:underline"
                    >
                      <Download size={16} /> Download
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
