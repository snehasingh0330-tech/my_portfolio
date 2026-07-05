import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import SectionHeading from "@/components/ui/SectionHeading";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#060B18] py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-10 lg:px-16">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Great Together."
          description="I'm currently looking for Software Engineering internship opportunities and exciting collaborations."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-10">
            <h2 className="text-4xl font-bold text-white">
              Contact Me
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              Feel free to reach out regarding internships,
              projects, collaborations or simply to say hello.
            </p>

            <div className="mt-10 space-y-6">
              <a
                href="mailto:snehasingh0330@gmail.com"
                className="flex items-center gap-4 text-lg text-slate-300 hover:text-blue-400"
              >
                <FaEnvelope />
                snehasingh0330@gmail.com
              </a>

              <a
                href="https://github.com/snehasingh0330-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-lg text-slate-300 hover:text-blue-400"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/sneha-singh-689892341/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-lg text-slate-300 hover:text-blue-400"
              >
                <FaLinkedin />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-10">
            <form className="space-y-6">
              <input
                placeholder="Your Name"
                className="w-full rounded-xl border border-white/10 bg-[#030712] px-5 py-4 text-white outline-none focus:border-blue-500"
              />

              <input
                placeholder="Your Email"
                className="w-full rounded-xl border border-white/10 bg-[#030712] px-5 py-4 text-white outline-none focus:border-blue-500"
              />

              <textarea
                rows={6}
                placeholder="Your Message"
                className="w-full rounded-xl border border-white/10 bg-[#030712] px-5 py-4 text-white outline-none focus:border-blue-500"
              />

              <button
                className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold transition hover:bg-blue-700"
              >
                Send Message &rarr;
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
