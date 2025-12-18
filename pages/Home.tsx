import React from 'react';
import { ArrowRight, Leaf, ShieldCheck, Sun, Truck } from 'lucide-react';
import { Page, Product, Testimonial } from '../types';
import { PRODUCTS, TESTIMONIALS } from '../constants';

interface HomeProps {
  setPage: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ setPage }) => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/10/1920/1080" 
            alt="Paddy Field" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="max-w-3xl text-white animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <h2 className="text-secondary font-bold tracking-widest uppercase mb-4">Premium Agri Foods</h2>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Purity in Every <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-200">Grain We Harvest</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-200 mb-8 max-w-xl leading-relaxed">
              From the fertile fields of India to your kitchen. Nutri Gate brings you the finest selection of Rice, Pulses, and Grains, processed with care and passion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setPage(Page.PRODUCTS)}
                className="px-8 py-4 bg-primary hover:bg-green-800 text-white rounded-full font-bold transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Explore Products <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => setPage(Page.CONTACT)}
                className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-stone-900 text-white rounded-full font-bold transition-all flex items-center justify-center"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <div className="bg-primary text-white py-12 relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-xl shadow-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <Leaf className="text-secondary w-10 h-10" />
            <h3 className="font-bold text-lg">100% Natural</h3>
            <p className="text-sm text-green-100">No chemicals, just nature</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <ShieldCheck className="text-secondary w-10 h-10" />
            <h3 className="font-bold text-lg">Quality Tested</h3>
            <p className="text-sm text-green-100">Lab certified purity</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Sun className="text-secondary w-10 h-10" />
            <h3 className="font-bold text-lg">Farm Fresh</h3>
            <p className="text-sm text-green-100">Direct from farmers</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Truck className="text-secondary w-10 h-10" />
            <h3 className="font-bold text-lg">Global Delivery</h3>
            <p className="text-sm text-green-100">Export quality logistics</p>
          </div>
        </div>
      </div>

      {/* About Preview */}
      <section className="py-24 bg-stone-50">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src="https://picsum.photos/id/292/600/700" alt="Rice Bowl" className="rounded-2xl shadow-2xl w-full h-auto object-cover" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-secondary rounded-full flex items-center justify-center hidden md:flex">
              <div className="text-center p-4">
                <span className="block text-4xl font-bold text-stone-900">25+</span>
                <span className="text-sm font-bold text-stone-800 uppercase">Years of Excellence</span>
              </div>
            </div>
          </div>
          <div>
            <span className="text-primary font-bold tracking-widest uppercase mb-2 block">Who We Are</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-6">NutriSupra Agri Pvt. Ltd.</h2>
            <p className="text-stone-600 mb-6 text-lg leading-relaxed">
              Established with a vision to bridge the gap between farmers and global consumers, NutriSupra has grown into a leading name in the agro-food industry. Our brand, <strong>Nutri Gate</strong>, stands for trust, transparency, and taste.
            </p>
            <p className="text-stone-600 mb-8 text-lg leading-relaxed">
              We specialize in processing and exporting high-quality Basmati Rice, Non-Basmati Rice, Pulses, and Spices using state-of-the-art technology while retaining traditional values.
            </p>
            <button 
              onClick={() => setPage(Page.ABOUT)}
              className="text-primary font-bold text-lg border-b-2 border-primary pb-1 hover:text-green-800 transition-colors"
            >
              Read Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <span className="text-secondary font-bold tracking-widest uppercase mb-2 block">Our Harvest</span>
            <h2 className="font-serif text-4xl font-bold text-stone-900">Featured Products</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group bg-stone-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-stone-100">
                <div className="relative overflow-hidden h-64">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide">
                    {product.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mb-2">{product.name}</h3>
                  <p className="text-stone-600 mb-4 line-clamp-2">{product.description}</p>
                  <button 
                    onClick={() => setPage(Page.PRODUCTS)}
                    className="w-full py-3 border border-stone-300 rounded-lg font-bold text-stone-700 hover:bg-primary hover:border-primary hover:text-white transition-all"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => setPage(Page.PRODUCTS)}
              className="px-8 py-3 bg-stone-900 text-white rounded-full font-bold hover:bg-stone-800 transition-colors"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <Leaf size={400} />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-white mb-4">What Our Partners Say</h2>
            <div className="w-24 h-1 bg-secondary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-white">
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-secondary" />
                  <div>
                    <h4 className="font-bold text-lg">{t.name}</h4>
                    <span className="text-sm text-stone-300">{t.role}</span>
                  </div>
                </div>
                <p className="italic text-stone-200 leading-relaxed">"{t.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;