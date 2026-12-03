import Link from "next/link";
import { Button, Logo } from "./ui";

const links = [
  { href: "#product", label: "Product" },
  { href: "#tour", label: "How it works" },
  { href: "#security", label: "Security" },
  { href: "#integrations", label: "Integrations" },
];

export function Nav() {
  return (
    <header className="rs-nav">
      <div className="rs-wrap rs-nav__in">
        <Link href="/outbound" aria-label="Reason home">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="rs-nav__links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <Button href="#start">Start building</Button>
      </div>
    </header>
  );
}
