import Image from "next/image";
export default function Home() {
  return (
    <main className="relative min-h-screen text-white">
      <div className="absolute inset-0 -z-10">
  <Image
    src="/images/hero.jpg"
    alt="Dual Lab"
    fill
    className="object-cover"
    priority
  />
  <div className="absolute inset-0 bg-black/70"
></div>
</div>
      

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
            <a href="#">Catalogo</a>
            <a href="#">Personalizza</a>
            <a href="#">Chi siamo</a>
            <a href="#">Contatti</a>
          </nav>

        </div>
      </header>


      <section className="h-screen flex flex-col justify-center items-center text-center px-6">

        <h2 className="text-7xl font-black leading-tight">
          Creiamo il futuro
          <br />
          con la stampa 3D
        </h2>

        <p className="mt-8 text-zinc-400 text-xl max-w-3xl">
          Oggetti personalizzati, gadget, lampade, portachiavi e idee uniche
          realizzate con stampa 3D professionale.
        </p>

        <div className="flex gap-6 mt-12">

          <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl font-bold">
            Scopri il catalogo
          </button>

          <button className="border border-white px-8 py-4 rounded-xl">
            Contattaci
          </button>

        </div>

      </section>

    </main>
  );
}