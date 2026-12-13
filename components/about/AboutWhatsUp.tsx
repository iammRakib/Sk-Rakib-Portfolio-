"use client";

import Image from "next/image";

export function AboutWhatsUp() {
  return (
    <section className="my-12 sm:my-16 relative">
      {/* Header in Minecraft Font */}
      <div className="text-center mb-8 sm:mb-10">
        <span className="font-caveat text-2xl text-ink-muted font-bold block mb-1">
          about me!
        </span>
        <div className="inline-block bg-white border-2 border-black px-5 py-1.5 rounded-md shadow-[3px_3px_0px_#000]">
          <h3 className="font-minecraft text-sm sm:text-base font-bold text-ink uppercase">
            WHAT&apos;S UP
          </h3>
        </div>
      </div>

      {/* Three Column Grid: Left Polaroid + Center Story + Right Polaroid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left Polaroid */}
        <div className="md:col-span-3 flex justify-center order-2 md:order-1">
          <div className="relative bg-white p-3 pb-6 rounded-xs shadow-[0_12px_30px_rgba(0,0,0,0.08)] border border-neutral-200 transform -rotate-3 hover:rotate-0 transition-transform w-52 sm:w-56">
            {/* Clean Translucent Tape */}
            <div className="w-12 h-4 bg-sky-200/80 border border-sky-300 absolute -top-2.5 left-4 -rotate-6 z-10" />

            <div className="aspect-square bg-neutral-900 rounded-xs overflow-hidden relative">
              <Image
                src="/images/hero-profile.jpg"
                alt="Rakib Deep Work Portrait"
                fill
                sizes="(max-width: 768px) 208px, 224px"
                className="object-cover grayscale contrast-110"
              />
            </div>

            <div className="mt-3 text-center">
              <span className="font-caveat text-lg text-ink font-bold block">
                deep work focus ⚡
              </span>
              <span className="font-minecraft text-[10px] text-ink-muted">
                2026 EDITION
              </span>
            </div>
          </div>
        </div>

        {/* Center Story */}
        <div className="md:col-span-6 text-center px-2 order-1 md:order-2">
          <p className="font-caveat text-2xl sm:text-3xl text-ink leading-relaxed font-bold">
            I&apos;m a product engineer who gets a little too excited about
            making complicated things feel simple. ✨ I care about the small
            details, the edge cases everyone forgets, and shipping work that
            genuinely makes someone&apos;s day easier. 🎨
          </p>

          {/* Colorful Scalloped Chips */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            <div className="bg-[#FEF08A] text-amber-950 border-2 border-black px-3.5 py-1.5 rounded-xl font-minecraft text-xs font-bold shadow-[2px_2px_0px_#000]">
              Interaction Design
            </div>

            <div className="bg-[#A7F3D0] text-emerald-950 border-2 border-black px-3.5 py-1.5 rounded-xl font-minecraft text-xs font-bold shadow-[2px_2px_0px_#000]">
              Systems Architecture
            </div>

            <div className="bg-[#FBCFE8] text-rose-950 border-2 border-black px-3.5 py-1.5 rounded-xl font-minecraft text-xs font-bold shadow-[2px_2px_0px_#000]">
              Full-Stack MERN
            </div>

            <div className="bg-[#2563EB] text-white border-2 border-black px-3.5 py-1.5 rounded-xl font-minecraft text-xs font-bold shadow-[2px_2px_0px_#000]">
              Motion &amp; Systems
            </div>
          </div>
        </div>

        {/* Right Polaroid */}
        <div className="md:col-span-3 flex justify-center order-3">
          <div className="relative bg-white p-3 pb-6 rounded-xs shadow-[0_12px_30px_rgba(0,0,0,0.08)] border border-neutral-200 transform rotate-3 hover:rotate-0 transition-transform w-52 sm:w-56">
            {/* Clean Translucent Tape */}
            <div className="w-12 h-4 bg-purple-200/80 border border-purple-300 absolute -top-2.5 right-4 rotate-6 z-10" />

            <div className="aspect-square bg-neutral-900 rounded-xs overflow-hidden relative">
              <Image
                src="/images/experience-kyptronix.png"
                alt="Engineering Lab Station"
                fill
                sizes="(max-width: 768px) 208px, 224px"
                className="object-cover contrast-105"
              />
            </div>

            <div className="mt-3 text-center">
              <span className="font-caveat text-lg text-ink font-bold block">
                my engineering lab 💻
              </span>
              <span className="font-minecraft text-[10px] text-ink-muted">
                KYPTRONIX // ONSITE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

