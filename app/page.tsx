import About from "./components/about";
import Timeline from "./components/timeline";
import Skills from "./components/skills";
import dynamic from "next/dynamic";

const PublicationsList = dynamic(() => import("./components/publications-list"), {
  loading: () => <div className="h-48" />,
});

const ContactSection = dynamic(() => import("./components/homepage/contact"), {
  loading: () => <div className="h-64" />,
});

export default function Home() {
  return (
    <div>
      <About />
      <Timeline />
      <Skills />
      <PublicationsList limit={6} />
      <ContactSection />
    </div>
  );
}
