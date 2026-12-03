"use client";

interface LegalHeroSectionProps {
  badge: string;
  title: string;
  description: string;
}

export default function LegalHeroSection({
  badge,
  title,
  description,
}: LegalHeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 py-24 lg:py-32">
      <div className="absolute -top-20 right-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute -bottom-20 left-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">
          <span className="text-sm font-semibold text-orange-400">
            {badge}
          </span>
        </div>

        <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
          {title}
        </h1>

        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-300 md:text-xl">
          {description}
        </p>

        <div className="relative mx-auto max-w-5xl px-6 text-center mt-6">
        <div className="inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">
            <span className="text-sm font-medium text-orange-400">

          Last Updated: May 31, 2026
            </span>
        </div>
        </div>
      </div>
    </section>
  );
}