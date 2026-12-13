"use client";

import { ArrowUpRight, Code2, Layers, Users2, TrendingUp } from "lucide-react";

export function AboutDrivesMe() {
  const pillars = [
    {
      icon: Code2,
      symbol: "</>",
      title: "Build for Impact",
      desc: "Turn ideas into useful, scalable, real-world solutions.",
      accent: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      icon: Layers,
      symbol: "❖",
      title: "Design with Purpose",
      desc: "Create experiences that are simple, intuitive, and accessible.",
      accent: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      icon: Users2,
      symbol: "👥",
      title: "Collaborate & Grow",
      desc: "Work with great people and elevate engineering craft every day.",
      accent: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      icon: TrendingUp,
      symbol: "📈",
      title: "Keep Evolving",
      desc: "Explore new tools, solve harder problems, and level up resilient systems.",
      accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
  ];

  return (
    <section className="my-14 sm:my-18 rounded-3xl bg-white/80 border border-black/10 p-6 sm:p-10 shadow-xs">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <span className="bg-[#CEFF1A] text-ink font-mono font-bold text-xs px-4 py-1 rounded-full inline-block mb-3 border border-ink/15 shadow-2xs">
          WHAT DRIVES ME?
        </span>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-sans">
          A mix of curiosity, problem-solving, and the joy of building — I love
          exploring new technologies, crafting thoughtful experiences, and
          turning ideas into real-world solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="group relative p-5 bg-white border border-black/10 hover:border-black rounded-2xl shadow-xs hover:shadow-md transition-all hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center font-mono font-bold text-xs ${pillar.accent}`}
                >
                  {pillar.symbol}
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>

              <h4 className="font-sans font-bold text-base text-ink mb-1.5">
                {pillar.title}
              </h4>
              <p className="text-xs text-ink-muted leading-relaxed font-sans">
                {pillar.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

