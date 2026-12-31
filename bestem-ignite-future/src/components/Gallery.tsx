import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Every picture dropped into src/assets/gallery shows up in the swipe row.
const more = Object.values(
  import.meta.glob("@/assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", { eager: true, import: "default" })
) as string[];

const Gallery = () => {
  const row = useRef<HTMLDivElement>(null);
  const slide = (way: number) =>
    row.current?.scrollBy({ left: way * row.current.clientWidth * 0.8, behavior: "smooth" });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: "/pictures/gallery 1.jpg",
      title: "Meet the robots",
      description: "Pupils explore mBot robots during a BeSTEM class."
    },
    {
      src: "/pictures/gallery 2.jpg",
      title: "Smart home system",
      description: "Controlled through Google Assistant, this project was built and presented by our young innovators."
    },
    {
      src: "/pictures/gallery 3.jpg",
      title: "Presenting on stage",
      description: "Explaining the team's robot to guests at a graduation ceremony."
    },
    {
      src: "/pictures/gallery 4.jpg",
      title: "Question time",
      description: "Pupils raise their hands to answer during a BeSTEM class."
    },
    {
      src: "/pictures/gallery 5.jpg",
      title: "Arduino programming",
      description: "Writing code and testing it on a real board."
    },
    {
      src: "/pictures/gallery 6.jpg",
      title: "Circuit builder",
      description: "Bringing an idea to life, one wire at a time."
    },
    {
      src: "/pictures/gallery 7.jpg",
      title: "Team effort",
      description: "Testing an Arduino circuit together."
    },
    {
      src: "/pictures/gallery 8.jpg",
      title: "Digital creativity",
      description: "Creating and sharing with everyday technology"
    },
    {
      src: "/pictures/gallery 9.jpg",
      title: "In the driver's seat",
      description: "Guiding a robot with a wired controller."
    }
  ];

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-6">
            Our Innovation in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore moments of discovery, creativity, and achievement from our BeSTEM community. 
            See how our students transform ideas into reality through hands-on STEM education.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group cursor-pointer bg-card rounded-lg overflow-hidden shadow-card hover:shadow-primary transition-all duration-300 hover:scale-105"
              onClick={() => openModal(index)}
            >
              <div className="aspect-video overflow-hidden">
                <img loading="lazy"
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {image.title}
                </h3>
                <p className="text-muted-foreground">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Swipe row */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-3xl font-bold text-primary">More moments</h3>
            <div className="flex gap-2">
              <Button variant="secondary" size="icon" aria-label="Previous pictures" onClick={() => slide(-1)}>
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button variant="secondary" size="icon" aria-label="Next pictures" onClick={() => slide(1)}>
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
          <div ref={row} tabIndex={0} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
            {more.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`BeSTEM moment ${i + 1}`}
                loading="lazy"
                className="h-72 md:h-96 w-auto max-w-[85vw] object-cover rounded-xl snap-start shrink-0"
              />
            ))}
          </div>
        </div>

        {/* Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-full">
              {/* Close Button */}
              <Button
                variant="secondary"
                size="icon"
                className="absolute -top-12 right-0 z-10"
                onClick={closeModal}
              >
                <X className="w-6 h-6" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10"
                onClick={prevImage}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10"
                onClick={nextImage}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Image */}
              <img loading="lazy"
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4 rounded-b-lg">
                <h3 className="text-xl font-semibold mb-2">
                  {galleryImages[selectedImage].title}
                </h3>
                <p className="text-gray-200">
                  {galleryImages[selectedImage].description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;