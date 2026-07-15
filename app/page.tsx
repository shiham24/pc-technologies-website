import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";

export default function HomePage() {
  return (
    <main>
      <Background />
      <Header />
      <Hero />
      <Services />
      <Contact />
      <footer>© 2026 PC Technologies. All Rights Reserved.</footer>
    </main>
  );
}
