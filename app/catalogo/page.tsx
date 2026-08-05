import Image from "next/image";
import Navbar from "../components/Navbar";

export default function Catalogo() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-900 text-white pt-28 p-10">

        <h1 className="text-5xl font-bold mb-10">
          Il nostro Catalogo
        </h1>

        <div className="bg-zinc-800 rounded-2xl overflow-hidden w-80 shadow-xl hover:scale-105 transition">

          <Image
            src="/images/kyogre.png"
            alt="Kyogre"
            width={500}
            height={500}
            className="w-full h-72 object-cover"
          />

          <div className="p-5">

            <h2 className="text-2xl font-bold">
              Kyogre
            </h2>

            <p className="text-zinc-400 mt-2">
              Statua 3D stampata e dipinta a mano.
            </p>

            <p className="text-3xl font-bold text-red-500 mt-4">
              €15
            </p>

            <button className="mt-5 w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl font-bold">
              Richiedi informazioni
            </button>

          </div>

        </div>

      </main>
    </>
  );
}