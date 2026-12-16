import { Link } from "@tanstack/react-router";
import { navLinks } from "@/components/Navbar";
import { InstagramIcon } from "@/components/InstagramIcon";
import { cafe } from "@/data/cafe";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-magenta bg-sun">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div>
          <img
            src="/assets/garuda-cafe-wordmark.png"
            alt="Garuda Cafe"
            width={616}
            height={93}
            loading="lazy"
            className="mx-auto h-7 w-auto md:mx-0"
          />
          <p className="mt-2 text-sm text-ink/80">
            Slow mornings, strong coffee.
          </p>
          <a
            href={cafe.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brown"
          >
            <InstagramIcon />
            @{cafe.instagramHandle}
          </a>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  activeProps={{ className: "text-brown underline decoration-magenta decoration-2 underline-offset-4" }}
                  className="text-sm font-semibold text-ink transition-colors hover:text-brown"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-brown/25 py-4 text-center text-xs text-ink/80">
        <p className="font-semibold tracking-wide">
          FSSAI License No. {cafe.fssai}
        </p>
        <p className="mt-1">
          © {new Date().getFullYear()} Garuda Cafe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
