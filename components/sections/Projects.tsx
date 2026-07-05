import FadeUp from "@/components/ui/FadeUp";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "NayePankh AI Assistant",
    image: "/projects/nayepankh.png",
    description:
      "AI-powered web application developed for an NGO using Google Gemini API with authentication, chat history and responsive design.",
    technologies: [
      "React.js",
      "Gemini API",
      "JavaScript",
      "Vite",
    ],
    github:
      "https://github.com/snehasingh0330-tech/NayePank-AI-Assistance",
    live: "https://naye-pank-ai-assistance.vercel.app/",
  },

  {
    title: "Comment Analyzer",
    image: "/projects/comment.png",
    description:
      "Machine learning based sentiment analysis application using NLP and Scikit-learn for text classification.",
    technologies: [
      "Python",
      "Scikit-learn",
      "NLP",
    ],
    github:
      "https://github.com/snehasingh0330-tech/Comment-Analyzer",
    live: "https://comment-analyzer-mmglxdgsegparpeolqpnyi.streamlit.app/",
  },

  {
    title: "Developer Portfolio",
    image: "/projects/portfolio.png",
    description:
      "Personal portfolio built using Next.js, TypeScript and Tailwind CSS with a modern responsive design.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    github:
      "https://github.com/snehasingh0330-tech",
    live: "#home",
  },
];

export default function Projects() {
  return (
    <FadeUp>
     <section
  id="projects"
  className="bg-[#050816] py-24"
>
  <div className="mx-auto max-w-[1600px] px-8">
  <div className="flex justify-center">

    {/* Main Project Box */}
    <div className="rounded-[28px] border border-white/10 bg-[#0b1120] px-14 py-20">

      {/* Top Row */}
      <div className="flex items-start justify-between">

        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I've Built"
          description="A collection of projects demonstrating my experience in AI, Machine Learning and modern web development."
        />

        <a
          href="https://github.com/snehasingh0330-tech"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center gap-2 text-[15px] font-medium text-[#3b82f6] hover:text-[#60a5fa]"
        >
          View all projects
          <ArrowRight size={16} />
        </a>

      </div>

      {/* Cards */}
      <div className="mt-16 flex justify-center gap-8">

        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
          />
        ))}

      </div>

    </div>
    </div>

  </div>
</section>
    </FadeUp>
  );
}
