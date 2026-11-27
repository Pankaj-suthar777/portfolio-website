import Link from "next/link";
import { secondaryNavigation } from "@/constants/navigation";
import { profile } from "@/constants/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-links">
        <nav aria-label="More pages">
          {secondaryNavigation.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav aria-label="Social and email">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
      </div>
      <p>© {new Date().getUTCFullYear()} {profile.name}</p>
    </footer>
  );
}
