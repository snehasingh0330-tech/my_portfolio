import SectionHeading from "@/components/ui/SectionHeading";
import SkillCard from "@/components/ui/SkillCard";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#060B18] py-24"
    >
      <div className="mx-auto w-full max-w-[1400px] px-10 lg:px-16">

        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I Work With"
          description="The technologies and tools I use to build modern software applications."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          <SkillCard
            title="Languages"
            color="purple"
            skills={[
              "Python",
              "JavaScript",
              "SQL",
              "C++ (Learning)"
            ]}
          />

          <SkillCard
            title="Frontend"
            color="blue"
            skills={[
              "React.js",
              "Next.js",
              "HTML5",
              "CSS3",
              "Tailwind CSS",
              "Vite"
            ]}
          />

          <SkillCard
            title="AI / ML"
            color="green"
            skills={[
              "Machine Learning",
              "Scikit-learn",
              "Natural Language Processing",
              "Google Gemini API"
            ]}
          />

          <SkillCard
            title="Tools"
            color="orange"
            skills={[
              "Git",
              "GitHub",
              "Vercel",
              "Jupyter Notebook"
            ]}
          />

        </div>

      </div>
    </section>
  );
}