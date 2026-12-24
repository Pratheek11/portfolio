"use client";

import Image from "next/image";
import { Button } from "primereact/button";

export default function Home() {
  return (
    <section className="mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-[1fr_220px] md:gap-12">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#718075]">Software developer · Bangalore, India</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] text-[#17231d] md:text-6xl">I build useful things for the web.</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#59645c]">
          I’m Pratheek, a software developer with 2+ years of experience building web applications, microservices, and LLM integrations with Angular, FastAPI, and Spring Boot.
        </p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
          {["Product interfaces", "Backend systems", "Applied AI", "Cloud-native apps"].map((item) => <span key={item} className="rounded-full border border-[#d9ded6] px-3 py-1.5 text-xs font-medium text-[#405047]">{item}</span>)}
        </div>
        <div className="mt-7">
          <Button label="Open résumé" icon="pi pi-external-link" onClick={() => window.open("/PratheekBJ.pdf", "_blank", "noopener,noreferrer")} />
        </div>
      </div>
      <div className="hidden justify-self-end md:block">
        <Image src="/profile.png" alt="Pratheek" width={220} height={220} priority className="aspect-square rounded-lg object-cover" />
      </div>
    </section>
  );
}
