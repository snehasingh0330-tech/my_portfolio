"use client";

export default function FadeUp({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="animate-[fade_0.8s_ease]">
      {children}
    </div>
  );
}