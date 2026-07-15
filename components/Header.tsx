import Image from "next/image";

const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Contact", "#contact"]
];

export default function Header() {
  return (
    <header className="site-header">

      <a className="brand" href="#home" aria-label="PC Technologies home">
        <Image
  src="/logo5.svg"
  alt="PC Technologies"
  width={95}
  height={95}
  priority
  className="header-logo"
/>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </nav>

      <a className="header-cta" href="#contact">
        Contact Us
      </a>

    </header>
  );
}

