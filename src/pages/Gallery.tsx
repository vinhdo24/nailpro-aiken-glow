import { Seo } from "@/components/seo/Seo";
import hero from "@/assets/hero-nails.jpg";
import manicure from "@/assets/manicure-service.jpg";
import pedicure from "@/assets/pedicure-luxury.jpg";
import pedicure2 from "@/assets/pedicure-service.jpg";
import gel from "@/assets/gel-manicure.jpg";
import extensions from "@/assets/nail-extensions.jpg";
import waxing from "@/assets/waxing-service.jpg";
import lash from "@/assets/eyelash-service.jpg";

const items = [
  { src: hero, alt: "Nail Pro & Spa salon interior in Aiken, SC" },
  { src: manicure, alt: "Basic manicure service at a nail salon in Aiken, SC" },
  { src: pedicure, alt: "Deluxe luxury pedicure with spa chair in Aiken, SC" },
  { src: gel, alt: "Gel polish manicure done in Aiken, SC" },
  { src: extensions, alt: "Acrylic nail extensions full set in Aiken, SC" },
  { src: pedicure2, alt: "Basic pedicure service in Aiken, SC" },
  { src: waxing, alt: "Eyebrow and facial waxing service in Aiken, SC" },
  { src: lash, alt: "Eyelash extensions service in Aiken, SC" },
];


const Gallery = () => (
  <>
    <Seo
      title="Gallery — Nail Pro & Spa Aiken, SC"
      description="Browse our gallery of manicures, pedicures, nail art and spa moments."
      path="/gallery"
      breadcrumbs={[{ name: "Home", url: "/" }, { name: "Gallery", url: "/gallery" }]}
    />
    <section className="container mx-auto px-4 py-14">
      <div className="text-center mb-10">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-2">Gallery</p>
        <h1 className="font-display text-4xl md:text-5xl text-gold-gradient">Our Work</h1>
        <div className="gold-divider w-32 mx-auto mt-3" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {items.map((it, i) => (
          <img
            key={i}
            src={it.src}
            alt={it.alt}
            loading="lazy"
            decoding="async"
            width={600}
            height={600}
            className="rounded-md aspect-square object-cover border border-border hover:border-gold hover:scale-[1.02] transition-smooth"
          />

        ))}
      </div>
    </section>
  </>
);

export default Gallery;
