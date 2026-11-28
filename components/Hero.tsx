import Link from "next/link";

// Put a glass-building photo URL here (Cloudinary link or /images/... file).
// If it fails to load, the glass-facade drawing below shows instead.
const HERO_IMAGE = "https://images.unsplash.com/photo-1438581804740-f817d8828dbf?auto=format&fit=crop&w=1600&q=70";

function optimise(url: string) {
  return url.includes("res.cloudinary.com") && url.includes("/image/upload/")
    ? url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1600/")
    : url;
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#2d2d2d] bg-[#080808]">
      {/* Glass facade drawing (fallback) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.10) 0 1px, transparent 1px 96px)",
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 72px)",
            "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.10) 45%, transparent 60%)",
            "linear-gradient(160deg, #0a1727 0%, #1c4d77 45%, #0a1727 100%)",
          ].join(", "),
        }}
      />

      {/* Photo (covers the drawing when it loads) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${optimise(HERO_IMAGE)}')` }}
      />

      {/* Darkening so the text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-[#080808]/55 to-[#080808]" />

      <div className="container relative py-20 text-center md:py-28 lg:py-36">
        <h1 className="text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl">
          Mighty God
          <span className="block text-[#d4af37]">Aluminium Tech</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#d0d0d0] sm:text-lg">
          Aluminium &amp; glass fabrication and installation.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="border border-white bg-white px-8 py-4 text-sm font-semibold text-[#080808] transition-all hover:bg-transparent hover:text-white"
          >
            View Our Work
          </Link>

          <Link
            href="/quote"
            className="border border-[#d4af37] px-8 py-4 text-sm font-semibold text-[#d4af37] transition-all hover:bg-[#d4af37] hover:text-[#080808]"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
