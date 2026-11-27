import Link from "next/link";
import Footer from "./Footer";
import NavLinks from "./NavLinks";
import ThemeSwitch from "../ThemeSwitch";
import { profile } from "@/constants/profile";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link className="site-wordmark" href="/">
          <span aria-hidden="true">~/</span> {profile.name}
        </Link>
        <NavLinks />
        <ThemeSwitch />
      </header>
      <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}
