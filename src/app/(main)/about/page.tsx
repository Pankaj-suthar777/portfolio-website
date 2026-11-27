import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/constants/profile";

export const metadata: Metadata = { title: "About · Pankaj Suthar" };

export default function AboutPage() {
  return (
    <div className="site-page narrow-page about-page">
      <h1 className="site-title">About</h1>
      <div className="site-prose">
        <p>I’m Pankaj Suthar, a 21-year-old software engineer at NanoThread. I’m drawn to systems where a small detail changes the behavior of the whole thing. Lately that’s meant looking at what happens when language models actually run.</p>
        <p>I’m also curious about how people make decisions and what it takes to build a small business on the internet.</p>
        <p>Writing is how I find the holes in an idea. If you spot one in a post, or have a good rabbit hole to share, <a href={`mailto:${profile.email}`}>send me an email</a>.</p>
      </div>
      <Link className="site-action" href="/blogs">Browse my writing <span aria-hidden="true">→</span></Link>
      <nav className="about-links" aria-label="Portfolio">
        <Link href="/projects">Projects</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/skills">Skills</Link>
      </nav>
    </div>
  );
}
