type SkillCardProps = {
  title: string;
  skills: string[];
  color: "purple" | "blue" | "green" | "orange";
};

const colors = {
  purple: {
    border: "border-purple-500/30",
    icon: "bg-purple-500/10 text-purple-400",
    dot: "bg-purple-400",
  },
  blue: {
    border: "border-blue-500/30",
    icon: "bg-blue-500/10 text-blue-400",
    dot: "bg-blue-400",
  },
  green: {
    border: "border-emerald-500/30",
    icon: "bg-emerald-500/10 text-emerald-400",
    dot: "bg-emerald-400",
  },
  orange: {
    border: "border-orange-500/30",
    icon: "bg-orange-500/10 text-orange-400",
    dot: "bg-orange-400",
  },
};

export default function SkillCard({
  title,
  skills,
  color,
}: SkillCardProps) {
  const theme = colors[color];

  return (
    <div
      className={`rounded-3xl border ${theme.border} bg-[#0B1220] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
    >
      <div
        className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${theme.icon}`}
      >
        <span className="text-2xl">⚡</span>
      </div>

      <h3 className="mb-6 text-2xl font-semibold text-white">
        {title}
      </h3>

      <ul className="space-y-4">
        {skills.map((skill) => (
          <li
            key={skill}
            className="flex items-center gap-3 text-slate-300"
          >
            <span
              className={`h-2 w-2 rounded-full ${theme.dot}`}
            ></span>

            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}