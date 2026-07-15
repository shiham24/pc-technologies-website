import {
  Building2,
  Camera,
  Cpu,
  Headset,
  Monitor,
  Network
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Premium Computers",
    text: "Curated desktops and laptops built for performance and reliability."
  },
  {
    icon: Cpu,
    title: "Custom PC Builds",
    text: "Tailor-made systems engineered around your exact workload."
  },
  {
    icon: Building2,
    title: "Enterprise IT",
    text: "End-to-end infrastructure solutions for growing businesses."
  },
  {
    icon: Network,
    title: "Networking",
    text: "Secure, scalable network design, deployment, and support."
  },
  {
    icon: Camera,
    title: "CCTV Solutions",
    text: "Advanced surveillance systems for homes and enterprises."
  },
  {
    icon: Headset,
    title: "Technical Support",
    text: "Responsive expert assistance whenever your systems need it."
  }
];

export default function Services() {
  return (
    <section id="services" className="services section-shell">
      <div id="about" className="section-heading reveal">
        <h2>Built for Business, Engineered for<br />Performance</h2>
        <p>A complete range of technology solutions designed for modern enterprises and professionals.</p>
      </div>
      <div className="service-grid">
        {services.map(({ icon: Icon, title, text }, index) => (
          <article className="service-card reveal" key={title} style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}>
            <div className="card-icon"><Icon size={23} strokeWidth={1.6} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
