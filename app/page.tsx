import Image from "next/image";
import { ArrowRight, Brain, Code2, Download, Dumbbell, ExternalLink, GraduationCap, Github, Globe, Linkedin, Mail } from "lucide-react";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

const icons = { code: Code2, brain: Brain, dumbbell: Dumbbell, cap: GraduationCap };
const XIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
);

function Section({ id, eyebrow, title, children, alt }: { id: string; eyebrow: string; title: string; children: React.ReactNode; alt?: boolean }) {
  return (
    <section id={id} className={`border-t border-line py-20 ${alt ? "bg-bg2" : ""}`}>
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-semibold text-acc">{eyebrow}</p>
        <h2 className="mb-8 mt-1 text-3xl font-bold tracking-tight">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const s = site.social;
  const socials = [
    { href: s.github, label: "GitHub", el: <Github size={20} /> },
    { href: s.linkedin, label: "LinkedIn", el: <Linkedin size={20} /> },
    { href: s.website, label: "Website", el: <Globe size={20} /> },
    { href: s.x, label: "X", el: <XIcon /> },
  ].filter((x) => x.href);

  return (
    <>
      <Header />
      <main>
        <section id="home" className="dark-scope bg-bg text-fg">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pt-12 md:grid-cols-[1fr_1fr] md:pt-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-acc">{site.eyebrow.join("  |  ")}</p>
              <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                Hi, I’m {site.first}
                <span className="block text-acc">{site.last}</span>
              </h1>
              <p className="mt-6 max-w-md text-lg text-mut">{site.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn btn-solid">View My Projects <ArrowRight size={16} /></a>
                <a href={site.resume} download className="btn btn-line">Download Resume <Download size={16} /></a>
              </div>
              <div className="mt-8 flex items-center gap-4">
                {socials.map((x) => (
                  <a key={x.label} href={x.href} aria-label={x.label} target="_blank" rel="noopener noreferrer" className="text-fg hover:text-acc">{x.el}</a>
                ))}
                <span className="ml-2 border-l border-line pl-4 text-sm text-mut">Build › Learn › Grow</span>
              </div>
            </div>
            <Image src="/hero.jpg" alt="Portrait of Muhammad Jawad Larik with the quote Better Code, Bigger Dreams" width={816} height={655} priority sizes="(min-width: 768px) 560px, 100vw" className="hero-img h-auto w-full" />
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-12">
            <div className="grid gap-6 rounded-2xl border border-line bg-card/60 p-7 sm:grid-cols-2 lg:grid-cols-4">
              {site.highlights.map((h) => {
                const Icon = icons[h.icon as keyof typeof icons];
                return (
                  <div key={h.title}>
                    <Icon className="text-acc" size={30} />
                    <h3 className="mt-3 text-lg font-semibold">{h.title}</h3>
                    <p className="mt-1 text-sm text-mut">{h.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="About me" title={site.aboutTitle}>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="max-w-prose text-mut">{site.about}</p>
              <p className="mt-6 inline-block border-b-4 border-acc font-hand text-3xl">“Discipline builds the freedom I want.”</p>
            </div>
            <dl className="rounded-2xl border border-line bg-card p-6">
              {site.facts.map(([k, v]) => (
                <div key={k} className="border-b border-line py-3 last:border-0">
                  <dt className="text-sm font-semibold text-acc">{k}</dt>
                  <dd className="text-sm text-mut">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="projects" eyebrow="Featured projects" title="My Work" alt>
          <div className="grid gap-6 md:grid-cols-3">
            {site.projects.map((p) => (
              <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card">
                {p.image ? (
                  <Image src={p.image} alt={`${p.title} screenshot`} width={640} height={360} className="h-44 w-full object-cover" />
                ) : (
                  <div className="grid h-44 place-items-center bg-gradient-to-br from-bg2 to-bg text-3xl font-bold text-acc" aria-hidden>{p.title}</div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="text-sm text-mut">{p.sub}</p>
                  <p className="mt-3 flex-1 text-sm text-mut">{p.desc}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mut">{t}</li>)}
                  </ul>
                  <div className="mt-4 flex gap-5 text-sm font-semibold text-acc">
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">Live Demo <ArrowRight size={14} /></a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">GitHub <ExternalLink size={14} /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" eyebrow="My skills" title="Technologies & Tools">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(site.skills).map(([group, items]) => (
              <div key={group} className="rounded-2xl border border-line bg-card p-5">
                <h3 className="mb-3 font-semibold">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((i) => <li key={i} className="rounded-lg border border-line px-3 py-1.5 text-sm text-mut">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="Experience" title="Professional Experience" alt>
          <ol className="max-w-3xl space-y-6 border-l-2 border-line pl-6">
            {site.experience.map((e) => (
              <li key={e.org} className="relative">
                <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full bg-acc" aria-hidden />
                <h3 className="font-semibold">{e.org}</h3>
                <p className="text-sm text-acc">{e.role} · {e.when}</p>
                <p className="mt-1 text-sm text-mut">{e.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" eyebrow="Education" title="Academic Background">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-card p-6">
              <h3 className="text-lg font-semibold">{site.education.school}</h3>
              <p className="text-mut">{site.education.degree}</p>
              <p className="mt-1 text-sm text-mut">{site.education.place} · {site.education.grad}</p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">Relevant coursework</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-mut">{site.coursework.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </Section>

        <Section id="certifications" eyebrow="Certifications & achievements" title="Credentials" alt>
          <ul className="grid gap-4 md:grid-cols-2">
            {site.certs.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-line bg-card p-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="text-sm text-mut">{d}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" eyebrow="Get in touch" title="Let’s Work Together">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="max-w-prose text-mut">{site.contactText}</p>
              <ul className="mt-6 space-y-3 text-sm">
                <li><a className="inline-flex items-center gap-2 hover:text-acc" href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a></li>
                {socials.map((x) => (
                  <li key={x.label}><a className="inline-flex items-center gap-2 hover:text-acc" href={x.href} target="_blank" rel="noopener noreferrer">{x.label}: {x.href.replace(/^https?:\/\/(www\.)?/, "")}</a></li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-6 text-center text-sm text-mut">
        © {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
      </footer>
    </>
  );
}
