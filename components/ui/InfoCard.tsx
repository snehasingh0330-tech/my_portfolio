type InfoCardProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function InfoCard({
  eyebrow,
  title,
  description,
}: InfoCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-8 transition duration-300 hover:border-blue-500/30 hover:-translate-y-1">
      <p className="mb-3 text-xs uppercase tracking-[0.35em] text-blue-400">
        {eyebrow}
      </p>

      <h3 className="text-3xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-3 leading-8 text-slate-400">
        {description}
      </p>
    </div>
  );
}