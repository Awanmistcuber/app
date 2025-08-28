import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Button } from "../components/ui/button.jsx";
import { Card, CardContent } from "../components/ui/card.jsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs.jsx";
import { Progress } from "../components/ui/progress.jsx";
import { Input } from "../components/ui/input.jsx";
import { Textarea } from "../components/ui/textarea.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select.jsx";
import { useToast } from "../hooks/use-toast.js";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog.jsx";
import { ChevronRight, ArrowDown, ImageIcon, Cpu, PenTool, Camera } from "lucide-react";

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="section-title text-2xl md:text-3xl">{title}</h2>
    {subtitle ? <p className="section-sub text-sm mt-1">{subtitle}</p> : null}
  </div>
);

const RoleCycler = ({ roles = [] }) => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!roles.length) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % roles.length), 2000);
    return () => clearInterval(t);
  }, [roles]);
  return (
    <span className="inline-block align-baseline transition-opacity duration-300 will-change-auto" key={idx}>
      <span className="hero-accent"> · {roles[idx]} </span>
    </span>
  );
};

const Hero = ({ hero }) => (
  <section className="hero">
    <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
      <p className="mono tracking-widest uppercase text-xs text-white/60">Portfolio</p>
      <h1 className="mt-3 text-4xl md:text-6xl font-extrabold">
        {hero?.name}
        {hero?.roles?.length ? <RoleCycler roles={hero.roles} /> : <span className="hero-accent"> · Flutter</span>}
      </h1>
      <p className="mt-3 text-white/80 max-w-2xl">{hero?.tagline}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        {hero?.ctaPrimary && (
          <a href={`#${hero.ctaPrimary.target}`} className="cta-button">{hero.ctaPrimary.label}</a>
        )}
        {hero?.ctaSecondary && (
          <a href={`#${hero.ctaSecondary.target}`} className="cta-button" style={{ borderColor: "#2a2a2b", background: "#111113" }}>
            {hero.ctaSecondary.label}
          </a>
        )}
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        <Card className="card-surface">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Cpu size={18} className="text-pink-300" />
              <p className="text-sm">ML/DL project experience</p>
            </div>
          </CardContent>
        </Card>
        <Card className="card-surface">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <PenTool size={18} className="text-purple-300" />
              <p className="text-sm">Design systems &amp; prototyping</p>
            </div>
          </CardContent>
        </Card>
        <Card className="card-surface">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Camera size={18} className="text-pink-300" />
              <p className="text-sm">Photography as a creative outlet</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12">
        <a href="#about" className="inline-flex items-center text-white/70 hover:text-white">
          Scroll to explore <ArrowDown className="ml-2" size={16} />
        </a>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="mx-auto max-w-6xl px-4 py-16">
    <SectionTitle title="About" subtitle="A quick snapshot" />
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="card-surface md:col-span-2">
        <CardContent className="p-6">
          <p className="text-white/80">
            I craft cross‑platform mobile apps with Flutter and shape user experiences with a systems mindset. I also explore
            deep learning projects—especially computer vision—and keep my eyes sharp through hobbyist photography.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="service-button pink">Flutter</span>
            <span className="service-button">UI/UX</span>
            <span className="service-button blue">ML/DL</span>
            <span className="service-button">Photography</span>
          </div>
        </CardContent>
      </Card>
      <Card className="card-surface">
        <CardContent className="p-6">
          <p className="text-sm text-white/70">Availability</p>
          <p className="mt-1">Open for freelance &amp; collaboration</p>
          <a href="#" className="mt-4 inline-flex items-center cta-button">
            <ArrowDown size={16} className="mr-2" /> Download CV
          </a>
        </CardContent>
      </Card>
    </div>
  </section>
);

const Skills = ({ skills = [] }) => (
  <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
    <SectionTitle title="Skills" subtitle="Core stacks and strengths" />
    <Tabs defaultValue={(skills[0]?.key) || "flutter"} className="w-full">
      <TabsList className="bg-white/5">
        {skills.map((s) => (
          <TabsTrigger key={s.key} value={s.key} className="data-[state=active]:bg-white/10">
            {s.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {skills.map((s) => (
        <TabsContent key={s.key} value={s.key} className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="card-surface">
              <CardContent className="p-6">
                <ul className="space-y-4">
                  {s.items.map((it) => (
                    <li key={it.name}>
                      <div className="flex items-center justify-between">
                        <span>{it.name}</span>
                        <span className="text-sm text-white/60">{it.level}%</span>
                      </div>
                      <Progress value={it.level} className="h-2 mt-2" />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="card-surface">
              <CardContent className="p-6">
                <p className="text-white/80">{s.notes}</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  </section>
);

const Projects = ({ projects = [] }) => (
  <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
    <SectionTitle title="Projects" subtitle="Must-showcase and more" />
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((p) => (
        <Dialog key={p.id}>
          <DialogTrigger asChild>
            <button className="project-card text-left" style={{ background: p.color }}>
              <div className="title text-lg">{p.title}</div>
              <p className="summary mt-1">{p.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="badge-pill bg-black/20 text-black">{t}</span>
                ))}
              </div>
              <div className="absolute right-3 bottom-3 opacity-70">
                <ChevronRight />
              </div>
            </button>
          </DialogTrigger>
          <DialogContent className="bg-black border-white/10">
            <DialogHeader>
              <DialogTitle className="text-white">{p.title}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="card-surface p-4 flex items-center justify-center">
                <div className="h-40 w-full rounded-md flex items-center justify-center" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <ImageIcon className="text-white/50" />
                </div>
              </div>
              <div>
                <p className="text-white/80">{p.details}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="service-button">{t}</span>
                  ))}
                </div>
                {p.links?.github && (
                  <a href={p.links.github} target="_blank" rel="noreferrer" className="mt-4 inline-flex cta-button">GitHub</a>
                )}
                {p.links?.live && (
                  <a href={p.links.live} target="_blank" rel="noreferrer" className="mt-4 inline-flex cta-button" style={{ marginLeft: 8 }}>Live</a>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  </section>
);

const Gallery = ({ items = [] }) => (
  <section id="gallery" className="mx-auto max-w-6xl px-4 py-16">
    <SectionTitle title="Gallery" subtitle="Photography categories" />
    <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
      {items.map((g) => (
        <div key={g.id} className="rounded-lg aspect-[4/3] relative overflow-hidden" style={{ background: g.tone }}>
          <div className="absolute inset-0" style={{ background: "radial-gradient(transparent, rgba(0,0,0,0.35))" }} />
          <span className="absolute left-3 bottom-3 text-sm text-white/80">{g.title}</span>
        </div>
      ))}
    </div>
  </section>
);

const Contact = () => {
  const { toast } = useToast();
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await api.postContact(payload);
      if (res && res.id) {
        toast({ title: "Message sent", description: "Thanks! I'll get back to you soon." });
        e.currentTarget.reset();
      } else {
        toast({ title: "Send failed", description: "Unexpected response.", variant: "destructive" });
      }
    } catch (err) {
      console.error("Contact error", err?.response?.data || err?.message);
      toast({ title: "Send failed", description: "Please try again.", variant: "destructive" });
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle title="Contact" subtitle="Let’s build something" />
      <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2">
        <Card className="card-surface md:col-span-2">
          <CardContent className="p-6 grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-white/70">Name</label>
              <Input required name="name" placeholder="Your name" className="mt-1 bg-white/5 border-white/10 text-white" />
            </div>
            <div>
              <label className="text-sm text-white/70">Email</label>
              <Input required type="email" name="email" placeholder="you@example.com" className="mt-1 bg-white/5 border-white/10 text-white" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-white/70">Message</label>
              <Textarea required name="message" placeholder="Tell me about your project..." className="mt-1 bg-white/5 border-white/10 text-white" rows={5} />
            </div>
            <div className="md:col-span-2 flex items-center gap-3">
              <label className="text-sm text-white/70">Interest</label>
              <Select name="interest" onValueChange={(val)=>{const el=document.querySelector('input[name=interest]'); if(el) el.value = val;}}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Choose interest" />
                </SelectTrigger>
                <SelectContent className="bg-black border-white/10 text-white">
                  <SelectItem value="Flutter">Flutter</SelectItem>
                  <SelectItem value="UI/UX">UI/UX</SelectItem>
                  <SelectItem value="ML/DL">ML/DL</SelectItem>
                  <SelectItem value="Photography">Photography</SelectItem>
                </SelectContent>
                <input type="hidden" name="interest" />
              </Select>
            </div>
            <div className="md:col-span-2">
              <Button type="submit" className="bg-white text-black hover:bg-white/90">Send message</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </section>
  );
};

export default function Home() {
  const [hero, setHero] = useState(null);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [h, s, p, g] = await Promise.all([
          api.getHero(),
          api.getSkills(),
          api.getProjects(),
          api.getGallery(),
        ]);
        setHero(h); setSkills(s); setProjects(p); setGallery(g);
      } catch (e) {
        console.log("API unreachable; UI will render partial if any");
      }
    };
    load();
  }, []);

  return (
    <>
      <Hero hero={hero} />
      <About />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Gallery items={gallery} />
      <Contact />
    </>
  );
}