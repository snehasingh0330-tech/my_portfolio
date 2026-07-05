export default function Badge({ text }: { text: string }) {
  return (
    <span className="rounded-md border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-[13px] font-medium text-blue-400">
      {text}
    </span>
  );
}