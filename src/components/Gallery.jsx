import './Gallery.css';

const Gallery = () => {
  const images = [
    { id: 1, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.55.52 (1).jpeg", alt: "Gallery Image 1", type: "wide" },
    { id: 2, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.55.52 (2).jpeg", alt: "Gallery Image 2", type: "tall" },
    { id: 3, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.55.52 (3).jpeg", alt: "Gallery Image 3", type: "square" },
    { id: 4, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.04 (1).jpeg", alt: "Gallery Image 4", type: "square" },
    { id: 5, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.04.jpeg", alt: "Gallery Image 5", type: "wide" },
    { id: 6, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.05 (1).jpeg", alt: "Gallery Image 6", type: "square" },
    { id: 7, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.05 (2).jpeg", alt: "Gallery Image 7", type: "tall" },
    { id: 8, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.05.jpeg", alt: "Gallery Image 8", type: "square" },
    { id: 9, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.06 (1).jpeg", alt: "Gallery Image 9", type: "wide" },
    { id: 10, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.06 (2).jpeg", alt: "Gallery Image 10", type: "square" },
    { id: 11, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.06 (3).jpeg", alt: "Gallery Image 11", type: "tall" },
    { id: 12, src: "/Gallery/WhatsApp Image 2026-04-08 at 22.56.06.jpeg", alt: "Gallery Image 12", type: "square" }
  ];

  return (
    <section id="gallery" className="section">
      <div className="container">
        <h2 className="section-title">Life at Nikitha</h2>
        <div className="gallery-masonry">
          {images.map((img) => (
            <div key={img.id} className={`gallery-item img-container img-zoom item-${img.type}`}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
