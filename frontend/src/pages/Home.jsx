import React, { useEffect, useState } from "react";
import axios from "axios";
import { HERO, SKILLS, PROJECTS, GALLERY } from "../mock/mock";
import { Button } from "../components/ui/button.jsx";
import { Card, CardContent } from "../components/ui/card.jsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs.jsx";
import { Progress } from "../components/ui/progress.jsx";
import { Input } from "../components/ui/input.jsx";
import { Textarea } from "../components/ui/textarea.jsx";
import { useToast } from "../hooks/use-toast.js";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog.jsx";
import { ChevronRight, ArrowDown, ImageIcon, Cpu, PenTool, Camera } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="section-title text-2xl md:text-3xl">{title}</h2>
    {subtitle ? <p className="section-sub text-sm mt-1">{subtitle}</p> : null}
  </div>
);

const Hero = () => (
  <section className="hero">
    <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
      <p className="mono tracking-widest uppercase text-xs text-white/60">Portfolio</p>
      <h1 className="mt-3 text-4xl md:text-6xl font-extrabold">
        {HERO.name} <span className="hero-accent">· Flutter</span> <span className="hero-accent-2">· Design</span>
      </h1>
      <p className="mt-3 text-white/80 max-w-2xl">{HERO.tagline}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`#${HERO.ctaPrimary.target}`} className="cta-button">{HERO.ctaPrimary.label}</a>
        <a href={`#${HERO.ctaSecondary.target}`} className="cta-button" style={{ borderColor: "#2a2a2b", background: "#111113" }}>
          {HERO.ctaSecondary.label}
        </a>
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

const Skills = () => (
  <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
    <SectionTitle title="Skills" subtitle="Core stacks and strengths" />
    <Tabs defaultValue="flutter" className="w-full">
      <TabsList className="bg-white/5">
        {SKILLS.map((s) => (
          <TabsTrigger key={s.key} value={s.key} className="data-[state=active]:bg-white/10">
            {s.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {SKILLS.map((s) => (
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

const Projects = () => (
  <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
    <SectionTitle title="Projects" subtitle="A mix of apps, design, and ML" />
    <div className="grid gap-6 md:grid-cols-2">
      {PROJECTS.map((p) => (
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
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  </section>
);

const Gallery = () => (
  <section id="gallery" className="mx-auto max-w-6xl px-4 py-16">
    <SectionTitle title="Gallery" subtitle="Photography moods (placeholders)" />
    <div className="grid gap-4 grid-cols-2 md:grid-cols-3">
      {GALLERY.map((g) => (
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

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const key = "contactSubmissions";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.push({ ...payload, createdAt: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
      toast({ title: "Message saved (mock)", description: "I will wire this to the backend after your review." });
      e.currentTarget.reset();
    } catch (err) {
      toast({ title: "Save failed", description: "Please try again.", variant: "destructive" });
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
              <select name="interest" className="bg-white/5 border border-white/10 rounded-md px-2 py-2 text-sm">
                <option>Flutter</option>
                <option>UI/UX</option>
                <option>ML/DL</option>
                <option>Photography</option>
              </select>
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
  useEffect(() => {
    // Optional backend ping (no hardcoded URL). Safe even if backend is down.
    const hello = async () => {
      try {
        const res = await axios.get(`${API}/`);
        console.log(res.data.message);
      } catch (e) {
        console.log("Backend not reachable yet (okay for mock stage)");
      }
    };
    hello();
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Gallery />
      <Contact />
    </>
  );
}