import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4 relative">
      <div className="text-center space-y-8 max-w-4xl relative z-10">
        {/* Título principal */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)] animate-pulse">
            100 MEXICANOS DIJERON
          </h1>
          <div className="flex justify-center gap-2 mt-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)] animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>

        {/* Mensaje de bienvenida */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-cyan-300">
            ¡Bienvenido al Game Show!
          </h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
            Pon a prueba tus conocimientos con las respuestas más populares de 100 mexicanos.
            <br />
            ¿Estás listo para jugar?
          </p>
        </div>

        {/* Botón de empezar */}
        <div className="pt-8">
          <Link
            href="/cienmexicanos"
            className="inline-block px-12 py-6 bg-yellow-400 text-black text-2xl md:text-3xl font-bold rounded-lg shadow-[0_0_30px_rgba(250,204,21,0.6)] hover:bg-yellow-300 hover:shadow-[0_0_40px_rgba(250,204,21,0.8)] transform hover:scale-105 transition-all duration-300"
          >
            ¡EMPEZAR!
          </Link>
        </div>

        {/* Texto decorativo de fondo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <div className="text-9xl font-black text-yellow-400 transform -rotate-12">
            100 MEXICANOS DIJERON
          </div>
        </div>
      </div>
    </div>
  );
}
