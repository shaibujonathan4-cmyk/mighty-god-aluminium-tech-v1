import { connection } from "next/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ServicesSection from "@/components/ServicesSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTASection from "@/components/CTASection";
import WhatsAppButton from "@/components/WhatsAppButton";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const instant = false;

export default async function Home() {
  await connection();
  const supabase = await createSupabaseServerClient();

  const { data: projects } = await supabase
    .from("projects")
    .select(
      `
        id,
        title,
        slug,
        category,
        location,
        featured,
        project_images (
          image_url,
          display_order
        )
      `
    )
    .eq("published", true)
    .order("display_order", { ascending: true });

  const projectList = (projects ?? []).map((project) => {
    const images = [...(project.project_images ?? [])].sort(
      (a, b) => a.display_order - b.display_order
    );

    return {
      id: project.id,
      title: project.title,
      slug: project.slug,
      category: project.category,
      location: project.location,
      featured: Boolean(project.featured),
      image: images[0]?.image_url ?? null,
    };
  });

  // Featured projects first, then the rest
  const ordered = [
    ...projectList.filter((p) => p.featured),
    ...projectList.filter((p) => !p.featured),
  ];

  const featuredProjects = ordered.slice(0, 3);


  return (
    <>
      <Header />

      <main>
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <FeaturedProjects projects={featuredProjects} />
        <WhyChooseUs />
        <CTASection />
      </main>

      <Footer />

      <WhatsAppButton />
    </>
  );
}
