"use client";

import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";

const resumeUrl =
  "https://drive.google.com/file/d/148uIhbKt9_xBVpzMU32uV3Trrs1ze4Ow/view?usp=drive_link";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#050816]">

      {/* Background Glow */}
      <div className="absolute -left-52 -top-52 h-[620px] w-[620px] rounded-full bg-blue-600/10 blur-[180px]" />
      <div className="absolute -right-52 bottom-[-220px] h-[620px] w-[620px] rounded-full bg-cyan-500/10 blur-[180px]" />

      {/* Main Container */}
<div className="mx-auto flex min-h-[100vh] max-w-[1450px] items-center justify-center gap-50 px-10">
<section className="relative pb-24"></section>
  {/* LEFT SIDE */}
  <div className="ml-[340px] w-[480px]">

    {/* Badge */}
    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300 backdrop-blur-md">
      <Sparkles size={14} />
      Available for Software Engineering Internships
    </div>

    {/* Name */}
    <h1 className="mt-10 whitespace-nowrap text-[62px] font-extrabold leading-[1] tracking-[-2px] text-white">
      Sneha Singh
    </h1>

    {/* Role */}
    <h2 className="mt-4 text-[20px] font-semibold text-[#3b82f6]">
     Computer Science & Engineering Student
    </h2>

    {/* Description */}
    <div className="ml-10">
    <p className="mt-6 w-[430px] text-[17px] leading-8 text-slate-400">
       Passionate about building AI-powered applications,
      
        modern web experiences and solving real-world
      
        problems through clean and efficient code.
       
     I love turning ideas into impactful products.
      </p>
      </div>
          {/* Buttons */}
<div className="mt-12 flex items-center gap-5">

  {/* View Projects */}
  <a
    href="#projects"
    className="group flex h-11 w-[190px] items-center justify-center rounded-xl bg-[#2563eb] text-[15px] font-medium text-white transition-all duration-300 hover:bg-[#3b82f6]"
  >
    <span>View Projects</span>

    <ArrowRight
      size={16}
      strokeWidth={2}
      className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
    />
  </a>

  {/* View Resume */}
   <a
  href={resumeUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="group flex h-12 w-[190px] items-center justify-center rounded-xl border border-white/20 bg-transparent text-[15px] font-medium text-white transition-all duration-300 hover:border-[#3b82f6] hover:bg-white/5"
>
  <span>View Resume</span>
  <ExternalLink
    size={16}
    strokeWidth={2}
    className="ml-3 transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
  />
</a>

</div>
      <div className="h-3"></div>

          {/* Social Icons */}
          <div className="mt-10 flex gap-6">

            <a
              href="https://github.com/snehasingh0330-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#0f172a] transition-all duration-300 hover:border-blue-500 hover:bg-[#2563eb]"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/sneha-singh-689892341/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#0f172a] transition-all duration-300 hover:border-blue-500 hover:bg-[#2563eb]"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="mailto:snehasingh0330@gmail.com"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#0f172a] transition-all duration-300 hover:border-blue-500 hover:bg-[#2563eb]"
            >
              <FaEnvelope size={19} />
            </a>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex w-[500px] items-center justify-center">

          {/* Glow */}
          <div className="absolute h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[120px]" />

          {/* Outer Circle */}
          <div className="absolute h-[500px] w-[500px] rounded-full border border-blue-500/20" />

          {/* Blue Ring */}
          <div className="relative flex h-[390px] w-[390px] items-center justify-center rounded-full border-[5px] border-[#2f7df6] bg-[#08101d]">

            <Image
              src="/profile/sneha.jpg"
              alt="Sneha Singh"
              width={380}
              height={380}
              priority
              className="h-[380px] w-[380px] rounded-full object-cover"
            />

          </div>
                    {/* Decorative Dots */}
          <div className="absolute right-2 top-8 grid grid-cols-4 gap-3">
            {Array.from({ length: 16 }).map((_, index) => (
              <span
                key={index}
                className="h-2 w-2 rounded-full bg-blue-500/60"
              />
            ))}
          </div>

          {/* Floating Circle */}
          <div className="absolute left-8 top-20 h-5 w-5 rounded-full bg-blue-500/70 blur-[2px]" />

          {/* Bottom Circle */}
          <div className="absolute bottom-8 left-16 h-4 w-4 rounded-full bg-cyan-400" />

          {/* Small Ring */}
          <div className="absolute -left-8 bottom-28 h-8 w-8 rounded-full border border-blue-400/40" />

        </div>

      </div>

    </section>
  );
}
