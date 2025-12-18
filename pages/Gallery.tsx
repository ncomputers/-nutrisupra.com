import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen pb-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">Our Gallery</h1>
          <p className="text-stone-600">A glimpse into our world, from farm to factory.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer">
              <img 
                src={img} 
                alt={`Gallery ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase border border-white px-4 py-2">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;