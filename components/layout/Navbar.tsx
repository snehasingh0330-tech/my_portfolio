"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";

const resumeUrl =
  "https://drive.google.com/file/d/148uIhbKt9_xBVpzMU32uV3Trrs1ze4Ow/view?usp=drive_link";

const navLinks = [
  {
    name: "Projects",
    href: "#projects",
  },
  {
    name: "Skills",
    href: "#skills",
  },
  {
    name: "About",
    href: "#about",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-[1500px] items-center justify-between px-24">

        {/* Logo */}
        <Link
          href="/"
          className="ml-20 text-[34px] font-extrabold tracking-tight text-white transition hover:text-white"
        >
          Sneha
          <span className="text-[#3b82f6]">.</span>
        </Link>
          {/* Navigation */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-16 md:flex">
  {navLinks.map((link) => (
    <a
      key={link.name}
      href={link.href}
      className="group relative text-[15px] font-medium text-slate-200 transition-colors duration-300 hover:text-white"
    >
      {link.name}

      <span className="absolute left-0 -bottom-2 h-[2px] w-0 rounded-full bg-[#3b82f6] transition-all duration-300 group-hover:w-full"></span>
    </a>
  ))}
</nav>
         
        <a
  href={resumeUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="group flex h-12 w-[150px] items-center justify-center rounded-full border border-[#3b82f6] bg-transparent transition-all duration-300 hover:border-[#2563eb] hover:bg-[#2563eb]"
>
  <span className="text-[15px] font-medium text-white">
    View Resume
  </span>

  <ExternalLink
    size={15}
    strokeWidth={2}
    className="ml-2 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
  />
</a>

      </div>
    </header>
  );
}
