"use client";

import experience from '../../data/experience.json';

export default function Experience() {
  return (
    <section className="mx-auto w-full max-w-4xl">
      <h1 className="mb-7 text-3xl font-semibold text-[#17231d]">Experience</h1>
      <div className="space-y-4">
        {experience.map((item) => (
          <article key={`${item.company}-${item.role}`} className="relative rounded-lg border border-[#d9ded6] bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[#718075]">{item.company}</p>
                <h2 className="mt-1 text-lg font-semibold text-[#17231d]">{item.role}</h2>
              </div>
              <span className="rounded-full bg-[#e9f0e9] px-3 py-1 text-xs font-medium text-[#405b45]">{item.fromTo}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-[#59645c]">
              {item.description.flatMap((line) => line.split("\n")).filter(Boolean).map((line) => <li key={line}>{line.replace(/^\s*-\s*/, "")}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
