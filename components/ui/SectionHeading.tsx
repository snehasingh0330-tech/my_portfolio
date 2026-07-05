type Props = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <div className="max-w-[760px]">
      <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.22em] text-[#3b82f6]">
        {eyebrow}
      </span>

      <h2 className="mt-4 text-[50px] font-bold leading-tight text-white">
        {title}
      </h2>

      <p className="mt-5 max-w-[720px] text-[17px] leading-8 text-slate-400">
        {description}
      </p>
    </div>
  );
}