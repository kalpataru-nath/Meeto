import Image from "next/image";
import NavbarClient from "./components/NavbarClient";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <NavbarClient/>
      <main className="relative min-h-screen w-full bg-linear-to-br from-black via-zinc-900 to-black text-white overflow-hidden">
        <div className="absolute -top-12 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <Hero />
      </main>
       <Footer />
    </>
  );
}
