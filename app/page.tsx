import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Download,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  Settings,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ContactForm from "@/components/ContactForm";

const links = {
  resume:
    "https://drive.google.com/file/d/148uIhbKt9_xBVpzMU32uV3Trrs1ze4Ow/view?usp=drive_link",
  github: "https://github.com/snehasingh0330-tech",
  linkedin: "https://www.linkedin.com/in/sneha-singh-689892341/",
  email: "mailto:snehasingh0330@gmail.com",
};

const projects = [
  {
    title: "NayePankh AI Assistant",
    image: "/projects/nayepankh.png",
    description:
      "AI-powered web application for an NGO using Google Gemini API with authentication, chat history and responsive design.",
    tech: ["React", "Gemini API", "JavaScript", "Vite"],
    live: "https://naye-pank-ai-assistance.vercel.app/",
    github: "https://github.com/snehasingh0330-tech/NayePank-AI-Assistance",
  },
  {
    title: "Comment Analyzer",
    image: "/projects/comment.png",
    description:
      "Machine Learning based sentiment analysis application using NLP and Scikit-learn for text classification.",
    tech: ["Python", "Scikit-learn", "NLP"],
    live: "https://comment-analyzer-mmglxdgsegparpeolqpnyi.streamlit.app/",
    github: "https://github.com/snehasingh0330-tech/Comment-Analyzer",
  },
  {
    title: "Developer Portfolio",
    image: "/projects/portfolio.png",
    description:
      "Personal portfolio built using Next.js, TypeScript and Tailwind CSS with a modern and responsive design.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://myportfolio-one-rose-98.vercel.app/",
    github: "https://github.com/snehasingh0330-tech/My-Portfolio",
  },
];

const certificates = [
  {
    title: "Mentorship Program on Artificial Intelligence",
    issuer: "Launched Global",
    image: "/certificates/course-completion.png",
    href: "https://drive.google.com/file/d/1PcT9qynezVu6m2RcGjGzjCm8eavi8O--/view?usp=sharing",
  },
  {
    title: "AI Project Expo Participation",
    issuer: "Launched Global",
    image: "/certificates/participation-certificate.png",
    href: "https://drive.google.com/file/d/1b-8AsxaYhAaavRe3JSXyO1ZI5y7aYmO2/view?usp=sharing",
  },
  {
    title: "AIML with Data Science Workshop",
    issuer: "Edutech Life, EDC IIT Delhi",
    image: "/certificates/iit-delhi-certificate-horizontal.png",
    href: "https://drive.google.com/file/d/1kj462LCKugxoDVFm8hCjWriYEhIIbZsw/view?usp=sharing",
  },
];

const skills = [
  {
    title: "Languages",
    icon: Code2,
    tone: "purple",
    items: ["Python", "JavaScript", "SQL", "C++ (Learning)"],
  },
  {
    title: "Frontend",
    icon: Laptop,
    tone: "blue",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  },
  {
    title: "AI / Machine Learning",
    icon: BrainCircuit,
    tone: "green",
    items: [
      "Machine Learning",
      "Scikit-learn",
      "Natural Language Processing",
      "Google Gemini API",
    ],
  },
  {
    title: "Tools",
    icon: Settings,
    tone: "amber",
    items: ["Git", "GitHub", "Vercel", "Jupyter Notebook"],
  },
];

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "socials compact" : "socials"}>
      <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <FaGithub />
      </a>
      <a
        href={links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>
      <a href={links.email} aria-label="Email">
        <Mail size={compact ? 17 : 20} />
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <main id="home" className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Sneha home">
          Sneha<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="resume-pill"
          href={links.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Resume
          <Download size={16} />
        </a>
      </header>

      <section className="hero section-pad">
        <div className="hero-copy">
          <div className="availability">
            <Sparkles size={15} />
            Available for Software Engineering Internships
          </div>

          <h1>Sneha Singh</h1>
          <h2>Computer Science and Engineering Student</h2>
          <p>
            Passionate about building AI-powered applications, modern web
            experiences and solving real-world problems through clean and
            efficient code. I love turning ideas into impactful products.
          </p>

          <div className="hero-actions">
            <a className="primary-btn" href="#projects">
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              className="secondary-btn"
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
              <ArrowUpRight size={17} />
            </a>
          </div>

          <SocialLinks />
        </div>

        <div className="hero-art" aria-label="Portrait of Sneha Singh">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="dot-grid dot-top" />
          <div className="dot-grid dot-bottom" />
          <Sparkles className="star star-one" size={18} />
          <Sparkles className="star star-two" size={24} />
          <div className="portrait-ring">
            <Image
              src="/profile/sneha.jpg"
              alt="Sneha Singh"
              width={420}
              height={420}
              priority
              className="portrait"
            />
          </div>
        </div>
      </section>

      <section className="portfolio-panel" aria-label="Portfolio content">
        <section id="projects" className="panel-section">
          <div className="section-row">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2>Projects I&apos;ve Built</h2>
            </div>
            <a
              className="inline-link"
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              View all projects
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-shot">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 800px) 100vw, 31vw"
                  />
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tech.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.live} target={project.live.startsWith("#") ? "_self" : "_blank"} rel="noopener noreferrer">
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certificates" className="panel-section certificates-section">
          <p className="eyebrow">Certificates</p>
          <h2>Certifications</h2>

          <div className="certificate-grid">
            {certificates.map((certificate) => (
              <article className="certificate-card" key={certificate.title}>
                <a
                  href={certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${certificate.title} certificate`}
                >
                  <div className="certificate-shot">
                    <Image
                      src={certificate.image}
                      alt={`${certificate.title} certificate`}
                      fill
                      sizes="(max-width: 800px) 100vw, 31vw"
                    />
                  </div>
                  <div className="certificate-info">
                    <h3>{certificate.title}</h3>
                    <p>{certificate.issuer}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="panel-section skills-section">
          <p className="eyebrow">Technical Skills</p>
          <h2>Technologies I Work With</h2>

          <div className="skill-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <article className={`skill-card ${skill.tone}`} key={skill.title}>
                  <div className="skill-head">
                    <span className="skill-icon">
                      <Icon size={34} />
                    </span>
                    <h3>{skill.title}</h3>
                  </div>
                  <ul>
                    {skill.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bottom-grid">
          <div id="about" className="about-block">
            <p className="eyebrow">About Me</p>
            <h2>About Me</h2>
            <p>
              I am a Computer Science Engineering student with a strong
              interest in Artificial Intelligence, Machine Learning and Full
              Stack Development. I enjoy learning new technologies and building
              projects that create meaningful impact.
            </p>
            <p>
              I am currently improving my problem-solving skills through Data
              Structures & Algorithms in C++ and looking forward to contributing
              to innovative teams.
            </p>
            <a className="connect-btn" href="#contact">
              Let&apos;s Connect
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="info-stack">
            <div className="mini-info">
              <GraduationCap size={22} />
              <div>
                <strong>B.Tech CSE</strong>
                <span>2024 - 2028</span>
              </div>
            </div>
            <div className="mini-info">
              <MapPin size={22} />
              <div>
                <strong>Agra, India</strong>
              </div>
            </div>
            <div className="mini-info">
              <Mail size={22} />
              <div>
                <strong>snehasingh0330@gmail.com</strong>
              </div>
            </div>
          </div>

          <div id="contact" className="contact-block">
            <p className="eyebrow">Get In Touch</p>
            <h2>Contact Me</h2>
            <p>
              I am always open to discussing new opportunities, collaborations
              or interesting projects.
            </p>
            <ContactForm />
          </div>
        </section>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">
          Sneha<span>.</span>
        </a>
        <p>&copy; 2026 Sneha Singh. All rights reserved.</p>
        <SocialLinks compact />
      </footer>
    </main>
  );
}
