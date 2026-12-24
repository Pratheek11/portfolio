import Image from "next/image";
import NetworkWire from "@/components/NetworkWire";
import experience from "@/data/experience.json";
import projects from "@/data/projects.json";

const skillGroups = [
    { name: "Languages", items: "Java · Python · TypeScript · JavaScript · SQL" },
    { name: "Frontend", items: "React · Angular · Next.js · Tailwind CSS" },
    { name: "Backend", items: "Spring Boot · FastAPI · Node.js · REST · Microservices" },
    { name: "Platform & AI", items: "Docker · Kubernetes · LangGraph · RAG · LLMs" },
];

export default function Page() {
    return (
        <main className="site-shell">
            <header className="site-header">
                <a className="wordmark" href="#top" aria-label="Pratheek Achar, home">
                    <Image
                        className="header-avatar"
                        src="/dp.jpg"
                        alt=""
                        width={34}
                        height={34}
                        style={{ width: "34px", height: "34px", objectFit: "cover" }}
                    />
                    <span>PA<span>.</span></span>
                </a>
                <nav className="site-nav" aria-label="Main navigation">
                    <a href="#work">Work</a>
                    <a href="#experience">Experience</a>
                    <a href="#skills">Skills</a>
                    <a href="#contact">Contact</a>
                </nav>
                <a className="availability" href="mailto:pratheek1101@gmail.com"><span /> Available for opportunities</a>
            </header>
            <NetworkWire />

            <section className="hero-section page-width" id="top">
                <div className="hero-copy">
                    <p className="eyebrow">
                        <span className="eyebrow-location">Software engineer · Bengaluru</span>
                    </p>
                    <h1>Pratheek<br /><span>Achar.</span></h1>
                    <p className="hero-summary">I build software that connects products, backend systems, and the people who rely on them.</p>
                    <p className="hero-detail">At AT&amp;T, I build tools for network teams, microservices, and cloud workflows.</p>
                    <div className="hero-actions">
                        <a className="action-primary" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
                        <a className="action-secondary" href="/PratheekBJ.pdf" target="_blank" rel="noreferrer">Résumé <span aria-hidden="true">↗</span></a>
                    </div>
                </div>
                <figure className="hero-portrait">
                    <Image src="/dp.jpg" alt="Pratheek Achar" width={1200} height={1800} priority sizes="(max-width: 767px) 88vw, 40vw" />
                    <figcaption><span>NODE 01 / BENGALURU</span><span>UPLINK ACTIVE · VOICE + DATA</span></figcaption>
                </figure>
            </section>

            <section className="content-section page-width" id="work">
                <div className="section-heading">
                    <p className="section-index">01 / Data traffic · Selected work</p>
                    <h2>Things I’ve built</h2>
                </div>
                <div className="project-list">
                    {projects.map((project, index) => (
                        <article className="project-row" key={project.title}>
                            <span className="row-index">0{index + 1}</span>
                            <div className="project-copy">
                                <h3>{project.title}</h3>
                                <p>{project.description.split("\n\n")[0]}</p>
                            </div>
                            <p className="project-tech">{project.tech.join(" · ")}</p>
                            <a className="row-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>↗</a>
                        </article>
                    ))}
                </div>
            </section>

            <section className="content-section page-width" id="experience">
                <div className="section-heading">
                    <p className="section-index">02 / Routing table · Experience</p>
                    <h2>Where I’ve worked</h2>
                </div>
                <div className="experience-list">
                    {experience.map((job) => (
                        <article className="experience-row" key={`${job.company}-${job.role}`}>
                            <div className="experience-meta">
                                <span>{job.company}</span>
                                <span>{job.fromTo}</span>
                            </div>
                            <div>
                                <h3>{job.role}</h3>
                                <ul>
                                    {job.description.flatMap((entry) => entry.split("\n")).filter(Boolean).map((item) => (
                                        <li key={item}>{item.replace(/^\s*-\s*/, "")}</li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="content-section page-width" id="skills">
                <div className="section-heading">
                    <p className="section-index">03 / Protocol stack · Toolkit</p>
                    <h2>Tools for the whole stack</h2>
                </div>
                <div className="skill-list">
                    {skillGroups.map((group) => (
                        <div className="skill-row" key={group.name}>
                            <h3>{group.name}</h3>
                            <p>{group.items}</p>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="contact-section" id="contact">
                <div className="contact-inner page-width">
                    <div>
                        <p className="section-index">04 / Open channel · Get in touch</p>
                        <h2>Have something<br />good to build?</h2>
                    </div>
                    <div className="contact-links">
                        <a href="mailto:pratheek1101@gmail.com">pratheek1101@gmail.com <span aria-hidden="true">↗</span></a>
                        <a href="https://www.linkedin.com/in/pratheek-achar-9a290a1b1" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                        <a href="https://github.com/Pratheek11" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                    </div>
                    <p className="copyright">© 2026 Pratheek Achar <span>Made in Bengaluru</span></p>
                </div>
            </footer>
        </main>
    );
}