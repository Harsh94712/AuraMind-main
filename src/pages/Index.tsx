import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Research from "@/components/Research";
import Implementation from "@/components/Implementation";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <Features />
        <Research />
        <Implementation />
        <Contact />
      </main>
    </>
  );
};

export default Index;
