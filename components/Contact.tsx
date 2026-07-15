import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone
} from "lucide-react";

const contacts = [
  {
    icon: MapPin,
    label: "Address",
    value: <>311A, 1st Floor, Unity Plaza,<br />Bambalapitiya, Colombo 04</>,
    href: "https://maps.google.com/?q=Unity+Plaza+Bambalapitiya+Colombo+04"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 77 712 2207",
    href: "tel:+94777122207"
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@pctechnologies.lk",
    href: "mailto:info@pctechnologies.lk"
  }
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/94777122207" }
];

export default function Contact() {
  return (
    <section id="contact" className="contact section-shell">
      <div className="contact-panel reveal">
        <div className="section-heading compact">
          <h2>Get in Touch</h2>
          <p>Have a question or a project in mind? Our team is ready to help.</p>
        </div>

        <div className="contact-grid">
          {contacts.map(({ icon: Icon, label, value, href }) => (
            <a className="contact-item" href={href} key={label} target={label === "Address" ? "_blank" : undefined} rel="noreferrer">
              <span className="contact-icon"><Icon size={20} strokeWidth={1.7} /></span>
              <span className="contact-label">{label}</span>
              <span className="contact-value">{value}</span>
            </a>
          ))}
        </div>

        <div className="social-row">
          {socials.map(({ icon: Icon, label, href }) => (
            <a href={href} key={label} aria-label={label} target={href !== "#" ? "_blank" : undefined} rel="noreferrer">
              <Icon size={17} strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
