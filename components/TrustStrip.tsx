const trustPoints = [
  {
    title: "Professional Fabrication",
    description: "Carefully fabricated aluminium and glass.",
  },
  {
    title: "Quality Materials",
    description: "Selected for lasting performance.",
  },
  {
    title: "Expert Installation",
    description: "Clean and precise on every project.",
  },
  {
    title: "Custom Solutions",
    description: "Shaped around your space.",
  },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-[#2d2d2d] bg-[#111111]">
      <div className="container grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
        {trustPoints.map((point) => (
          <div key={point.title}>
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
              {point.title}
            </h2>

            <p className="mt-2 hidden text-sm leading-6 text-[#707070] md:block">
              {point.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
