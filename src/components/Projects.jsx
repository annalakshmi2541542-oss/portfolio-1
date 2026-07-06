import lead from "../assets/projects/lead.jpg";
import crm from "../assets/projects/CRM Automation System.jpg";
import aiContent from "../assets/projects/AI Content Generator.jpg";
import whatsapp from "../assets/projects/WhatsApp Bot Automation.jpg";

import reporting from "../assets/projects/Data Reporting Automation.jpg";
import invoice from "../assets/projects/Invoice Automation.jpg";
import resume from "../assets/projects/AI Resume Screening.jpg";
import analytics from "../assets/projects/Analytics Dashboard.jpg";

import { ArrowUpRight, ChevronRight } from "lucide-react";

const projects = [
  {
    image: lead,
    title: "Lead Generation Automation",
    category: "Workflow Automation",
    description:
      "Automated lead capture, enrichment, follow-up emails and CRM updates using n8n workflows.",
    tech: ["n8n", "Google Sheets", "Airtable"],
    file: "/view%20projects/1.%20LinkedIn%20Job%20Search%20Lead%20Generation.pdf",
  },
  {
    image: crm,
    title: "CRM Automation System",
    category: "Workflow Automation",
    description:
      "Automatically sync CRM records, create tasks and notifications.",
    tech: ["CRM", "Automation", "n8n"],
    file: "/view%20projects/2.%20CRM%20Automation.pdf",
  },
  {
    image: aiContent,
    title: "AI Content Generator",
    category: "AI Automation",
    description:
      "Generate blogs, emails and social media content automatically using AI.",
    tech: ["OpenAI", "n8n", "AI"],
    file: "/view%20projects/3.%20Draft%20Automation.pdf",
  },
  {
    image: whatsapp,
    title: "WhatsApp Bot Automation",
    category: "Chatbot Automation",
    description:
      "AI-powered WhatsApp chatbot for customer support and automated replies.",
    tech: ["WhatsApp", "OpenAI", "n8n"],
    file: "/view%20projects/4.%20WhatsApp%20Auto%20Reply%20Automation.pdf",
  },
  {
    image: reporting,
    title: "Data Reporting Automation",
    category: "Reporting Automation",
    description:
      "Collect business data and automatically generate reports.",
    tech: ["Google Sheets", "Reports", "n8n"],
    file: "/view%20projects/5.%20Data%20Reporting%20Automation.pdf",
  },
  {
    image: invoice,
    title: "Invoice Automation",
    category: "Business Automation",
    description:
      "Generate invoices automatically and deliver them via email.",
    tech: ["Invoices", "PDF", "n8n"],
    file: "/view%20projects/6.%20Invoice%20Agent.pdf",
  },
  {
    image: resume,
    title: "Talent Sourcing Agent",
    category: "HR Automation",
    description:
      "Automatically source and screen candidates using AI.",
    tech: ["AI", "Recruitment", "n8n"],
    file: "/view%20projects/7.%20Talent%20Scouring%20Agent.pdf",
  },
  {
    image: analytics,
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description:
      "Interactive dashboard with workflow analytics and business insights.",
    tech: ["React", "Charts", "Dashboard"],
    file: "/view%20projects/8.%20Analytics%20Dashboard.pdf",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-28">
      <div className="w-[90%] max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mt-5 text-gray-400 max-w-2xl mx-auto">
            Explore my latest automation projects that help businesses save
            time, reduce costs, and scale faster.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-[#141c2b] rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400 hover:-translate-y-2 duration-300 shadow-xl"
            >

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-52 object-cover hover:scale-110 duration-500"
              />

              <div className="p-5">

                <h3 className="text-white text-xl font-bold">
                  {project.title}
                </h3>

                <p className="text-cyan-400 text-sm mt-2">
                  {project.category}
                </p>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">

                  {project.tech.map((tech, i) => (

                    <span
                      key={i}
                      className="bg-cyan-400/20 text-cyan-400 text-xs px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <a
                  href={project.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black py-3 rounded-xl font-semibold duration-300"
                >
                  View Project
                  <ArrowUpRight size={18} />
                </a>

              </div>

            </div>

          ))}

        </div>

        <div className="flex justify-center mt-16">

          <button
            onClick={() =>
              window.open(
                "/view%20projects/8.%20Analytics%20Dashboard.pdf",
                "_blank"
              )
            }
            className="flex items-center gap-3 px-8 py-4 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black duration-300 font-semibold"
          >
            View More Projects
            <ChevronRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
}

export default Projects;