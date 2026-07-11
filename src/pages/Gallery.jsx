const Gallery = () => {
  const images = [
    'https://source.unsplash.com/300x200/?classroom',
    'https://source.unsplash.com/300x200/?hospital',
    'https://source.unsplash.com/300x200/?students',
    'https://source.unsplash.com/300x200/?medical-lab',
  ];
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <img key={index} src={src} alt={`gallery-${index}`} className="rounded shadow-md" />
        ))}
      </div>
    </div>
  );
};

export default Gallery;