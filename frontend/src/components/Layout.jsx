import React from "react";
import { Button } from "../components/ui/button.jsx";
import { Github, Mail } from "lucide-react";

const NavLink = ({ href, children }) => (
  <a href={href} className="nav-link text-sm md:text-base">
    {children}
  </a>
);

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/70 bg-black/60 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--color-mid-pink)" }} />
            <span className="font-semibold tracking-tight">Aman Bansal</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#gallery">Gallery</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <a href="https://github.com/Awanmistcuber" target="_blank" rel="noreferrer">
              <Button variant="secondary" className="bg-white/10 hover:bg-white/15 text-white border border-white/10">
                <Github size={16} className="mr-2" />
                GitHub
              </Button>
            </a>
            <a href="#contact" className="cta-button hidden md:inline-flex">
              <Mail size={16} className="mr-2" /> Contact
            </a>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 mt-24">
        <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--color-mid-purple)" }} />
              <span className="font-semibold tracking-tight">Aman Bansal</span>
            </div>
            <p className="mt-3 text-sm text-white/70">
              Flutter Developer · UI/UX Designer · ML/DL Projects · Photographer
            </p>
          </div>
          <div className="md:text-right text-sm footer">
            <p>© {new Date().getFullYear()} Aman Bansal. All rights reserved.</p>
            <p className="mt-1">Built with React &amp; shadcn/ui.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}