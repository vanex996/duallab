import Image from "next/image";
export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-6">

        <Image
  src="/images/logo.jpg"
  alt="Dual Lab"
  width={70}
  height={70}
  className="object-contain"
/>

        <nav className="flex gap-8 font-medium">
          <a href="#">Home</a>
          <a href="/catalogo">Catalogo</a>
          <a href="#">Personalizza</a>
          <a href="#">Chi siamo</a>
          <a href="#">Contatti</a>
        </nav>

      </div>
    </header>
  );
}