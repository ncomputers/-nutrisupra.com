import React, { useState } from 'react';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { generateProductImage } from '../services/geminiService';
import { Product } from '../types';

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [generatingIds, setGeneratingIds] = useState<Set<string>>(new Set());
  
  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  
  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleGenerateImage = async (product: Product, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click if any
    if (generatingIds.has(product.id)) return;

    setGeneratingIds(prev => {
      const next = new Set(prev);
      next.add(product.id);
      return next;
    });

    try {
      const imageUrl = await generateProductImage(product.name, product.description);
      if (imageUrl) {
        setGeneratedImages(prev => ({ ...prev, [product.id]: imageUrl }));
      }
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setGeneratingIds(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-stone-50 pb-20">
      {/* Header */}
      <div className="bg-stone-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Premium Range</h1>
          <p className="text-stone-400 max-w-2xl mx-auto">Discover our collection of high-quality grains, processed to perfection to preserve their natural nutrition and taste.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-lg scale-105' 
                  : 'bg-white text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-stone-100 group">
              <div className="relative h-64 overflow-hidden bg-stone-200">
                <img 
                  src={generatedImages[product.id] || product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* AI Generation Overlay Button */}
                <button
                  onClick={(e) => handleGenerateImage(product, e)}
                  disabled={generatingIds.has(product.id)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur hover:bg-white text-primary px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg flex items-center gap-2 transition-all hover:scale-105 z-10 disabled:opacity-80"
                  title="Generate a unique image using AI"
                >
                  {generatingIds.has(product.id) ? (
                    <>
                      <Loader2 size={12} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={12} />
                      {generatedImages[product.id] ? 'Regenerate Image' : 'AI Generate Image'}
                    </>
                  )}
                </button>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wide">
                  {product.category}
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="font-serif text-2xl font-bold text-stone-900">{product.name}</h3>
                </div>
               
                {/* Use AI Generated Description if available, otherwise fallback to short description */}
                <p className="text-stone-600 mb-6 leading-relaxed text-sm">
                  {product.aiGeneratedDescription || product.description}
                </p>
                
                <div className="mt-auto">
                  <h4 className="text-xs font-bold text-stone-400 mb-2 uppercase tracking-wide">Highlights</h4>
                  <ul className="space-y-1 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-stone-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-3 bg-stone-900 text-white rounded-lg font-bold hover:bg-primary transition-colors">
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;