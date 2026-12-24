"use client";

import { useState } from "react";
import { TabMenu } from "primereact/tabmenu";
import type { MenuItem } from "primereact/menuitem";
import Socials from "@/components/socials/socials";
import Home from "@/components/home/page";
import Experience from "@/components/experience/page";
import Projects from "@/components/projects/page";
import Skills from "@/components/skills/page";

const sections = [
    { label: "Home", icon: "pi pi-home" },
    { label: "Experience", icon: "pi pi-briefcase" },
    { label: "Projects", icon: "pi pi-code" },
    { label: "Skills", icon: "pi pi-bolt" },
    { label: "Contact", icon: "pi pi-envelope" },
];

export default function Page() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeSection = sections[activeIndex];
    const menuItems: MenuItem[] = sections.map(({ label, icon }) => ({ label, icon }));

    const renderSection = () => {
        switch (activeIndex) {
            case 1: return <Experience />;
            case 2: return <Projects />;
            case 3: return <Skills />;
            case 4:
                return (
                    <section className="mx-auto flex min-h-[360px] w-full max-w-3xl flex-col justify-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#718075]">Let’s connect</p>
                        <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#17231d] md:text-5xl">Have a good project in mind?</h1>
                        <p className="mt-4 max-w-xl leading-7 text-[#59645c]">I’m open to interesting software engineering roles and conversations about building useful products.</p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <a className="contact-link" href="mailto:pratheek1101@gmail.com"><i className="pi pi-envelope" aria-hidden="true" /> Email</a>
                            <a className="contact-link" href="https://www.linkedin.com/in/pratheek-achar-9a290a1b1" target="_blank" rel="noreferrer"><i className="pi pi-linkedin" aria-hidden="true" /> LinkedIn</a>
                            <a className="contact-link" href="https://github.com/Pratheek11" target="_blank" rel="noreferrer"><i className="pi pi-github" aria-hidden="true" /> GitHub</a>
                        </div>
                    </section>
                );
            default: return <Home />;
        }
    };

    return (
        <main className="portfolio flex h-full min-h-0 flex-col overflow-hidden bg-[#f5f6f2]">
            <div className="h-[72px] w-full">
                <Socials />
            </div>
            <nav className="portfolio-tabs mx-auto w-full max-w-6xl px-4 md:px-10" aria-label="Portfolio pages">
                <TabMenu model={menuItems} activeIndex={activeIndex} onTabChange={(event) => setActiveIndex(event.index)} />
            </nav>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-8 pt-5 md:px-10">
                <div className="mx-auto w-full max-w-6xl">
                    <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#718075]">
                        <span>Portfolio pod / {activeSection.label}</span>
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#71a985]" /> Deployed</span>
                    </div>
                    <div className="overflow-hidden rounded-lg border border-[#d9ded6] bg-white/70">
                        <div className="flex h-10 items-center justify-between border-b border-[#e7ebe4] px-4 text-xs text-[#748078]">
                            <span className="flex items-center gap-2"><i className="pi pi-box text-[#68846e]" aria-hidden="true" /> POD-{String(activeIndex + 1).padStart(2, "0")}</span>
                            <span>READY · {activeSection.label.toUpperCase()}</span>
                        </div>
                        <div key={activeSection.label} className="pod-deploy p-5 md:p-9">
                            {renderSection()}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}