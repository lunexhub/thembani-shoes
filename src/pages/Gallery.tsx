import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, X } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";
import gallery10 from "@/assets/gallery-10.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: gallery1,
      alt: "Sneaker cleaning in progress",
      category: "Normal Wash",
    },
    {
      src: gallery2,
      alt: "Clean Air Force 1 sneakers",
      category: "Normal Wash",
    },
    {
      src: gallery3,
      alt: "Shoe collection ready for cleaning",
      category: "Normal Wash",
    },
    {
      src: gallery4,
      alt: "Outdoor cleaning setup",
      category: "Events",
    },
    {
      src: gallery6,
      alt: "Before and after Converse cleaning",
      category: "Color Restoring",
    },
    {
      src: gallery7,
      alt: "Before and after Air Force 1",
      category: "Normal Wash",
    },
    {
      src: gallery8,
      alt: "Before and after Converse high-tops",
      category: "Normal Wash",
    },
    {
      src: gallery9,
      alt: "Mobile cleaning station setup",
      category: "Events",
    },
    {
      src: gallery10,
      alt: "Clean suede loafers",
      category: "Suede Cleaning",
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container-custom mx-auto text-center">
          <span className="text-primary font-medium text-sm tracking-widest uppercase">Our Work</span>
          <h1 className="font-display text-5xl md:text-6xl mt-2 mb-4 tracking-wide">
            GALLERY
          </h1>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto">
            See the transformations for yourself. Before and after results that speak for themselves.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium mb-2">
                      {image.category}
                    </span>
                    <p className="text-secondary-foreground text-lg font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-secondary/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-secondary-foreground hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="max-w-full max-h-[90vh] rounded-lg shadow-hover"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CTA */}
      <section className="section-padding bg-muted">
        <div className="container-custom mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-4 tracking-wide">
            WANT RESULTS LIKE <span className="text-primary">THESE</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Send us your sneakers and we'll make them look brand new. Contact us today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <a href="https://wa.me/27663242611" target="_blank" rel="noopener noreferrer">
                WhatsApp Us
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link to="/contact">Contact Page</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Gallery;
