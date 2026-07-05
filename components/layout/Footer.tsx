import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030712]">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 py-8 text-slate-400 md:flex-row">
        <h2 className="text-3xl font-bold text-white">
          Sneha<span className="text-blue-500">.</span>
        </h2>

        <p>&copy; 2026 Sneha Singh. All rights reserved.</p>

        <div className="flex gap-5 text-2xl">
          <a
            href="https://github.com/snehasingh0330-tech"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/sneha-singh-689892341/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:snehasingh0330@gmail.com">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
}
