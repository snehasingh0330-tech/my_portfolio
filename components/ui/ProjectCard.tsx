import Image from "next/image";
import Badge from "./Badge";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

type Props = {
  title: string;
  image: string;
  description: string;
  technologies: string[];
  github: string;
  live: string;
};

export default function ProjectCard({
  title,
  image,
  description,
  technologies,
  github,
  live,
}: Props) {
  return (
    <div className="group w-[330px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d1323] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_0_25px_rgba(37,99,235,0.15)]">

      {/* Project Image */}
      <div className="relative mx-4 mt-4 h-[175px] overflow-hidden rounded-xl border border-white/5">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col items-center px-5 pt-4 pb-5">

        {/* Title */}
        <h3 className="text-center text-[24px] font-bold leading-tight text-white">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-center text-[16px] leading-8 text-slate-400">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} text={tech} />
          ))}
        </div>

        {/* Links */}
        <div className="mt-5 flex items-center justify-center gap-6">

  {/* Live Demo */}
  <a
    href={live}
    target="_blank"
    rel="noopener noreferrer"
    className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#3b82f6] transition-all duration-300 hover:text-[#60a5fa]"
  >
    Live Demo

    <ArrowUpRight
      size={14}
      strokeWidth={2.2}
      className="transition-transform duration-300 group-hover:-translate-y-[1px] group-hover:translate-x-[1px]"
    />
  </a>

  {/* GitHub */}
  <a
    href={github}
    target="_blank"
    rel="noopener noreferrer"
    className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#3b82f6] transition-all duration-300 hover:text-[#60a5fa]"
  >
    GitHub

    <FaGithub
      size={15}
      className="transition-transform duration-300 group-hover:scale-110"
    />
  </a>

</div>

      </div>

    </div>
  );
}