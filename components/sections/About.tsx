import Button from "@/components/ui/Button";
import InfoCard from "@/components/ui/InfoCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#030712] py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-10 lg:px-16">
        <SectionHeading
          eyebrow="About Me"
          title="Curious. Consistent. Always Learning."
          description="I'm passionate about building intelligent software that solves real-world problems."
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-lg leading-9 text-slate-300">
              Hello! I&apos;m <strong className="text-white">Sneha Singh</strong>,
              a Computer Science Engineering student passionate about
              Artificial Intelligence, Machine Learning and Software Development.
            </p>

            <p className="mt-8 text-lg leading-9 text-slate-400">
              I enjoy creating AI-powered applications using React,
              Next.js, Python and Machine Learning while continuously
              improving my software engineering skills.
            </p>

            <p className="mt-8 text-lg leading-9 text-slate-400">
              My goal is to become a Software Engineer building
              scalable applications used by millions of users.
            </p>

            <div className="mt-10">
              <Button href="#contact">
                Let&apos;s Connect
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <InfoCard
              eyebrow="Education"
              title="B.Tech Computer Science Engineering"
              description="Raja Balwant Singh Engineering Technical Campus (2024-2028)"
            />

            <InfoCard
              eyebrow="Current Focus"
              title="Software Engineering"
              description="React, Next.js, Python, AI, Machine Learning"
            />

            <InfoCard
              eyebrow="Currently Learning"
              title="Data Structures & Algorithms"
              description="Strengthening problem-solving skills using C++."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
