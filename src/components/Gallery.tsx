import { images, type Illustration } from "@/data/menu";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";
import { SmartImage } from "./SmartImage";

const art: Illustration[] = ["burger", "double", "fries", "burger", "combo", "double"];
const spans = ["sm:col-span-2 sm:row-span-2", "", "", "sm:col-span-2", "sm:col-span-2", "sm:col-span-2"];

export function Gallery() {
  return (
    <section id="galeria" className="bg-coal py-20 sm:py-28">
      <div className="section">
        <SectionTitle eyebrow="Galeria" title={<>Para abrir <span className="text-fire">o apetite</span></>} />
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 sm:gap-4">
          {images.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 70} className={`gallery-cell group overflow-hidden rounded-3xl ${spans[i] ?? ""}`}>
              <SmartImage
                src={src}
                alt={`Foto ${i + 1} da galeria Fire Burger`}
                illustration={art[i % art.length]}
                fit="contain"
                className="h-full w-full"
                imgClassName="group-hover:scale-105 duration-[1200ms]"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
