import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen pb-20">
      {/* Hero */}
      <div className="container mx-auto px-4 md:px-6 mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
           <div className="order-2 md:order-1">
             <span className="text-primary font-bold uppercase tracking-widest mb-2 block">Our Story</span>
             <h1 className="font-serif text-4xl md:text-6xl font-bold text-stone-900 mb-6">Cultivating Trust Since 1998</h1>
             <p className="text-lg text-stone-700 mb-6 leading-relaxed">
               NutriSupra Agri Pvt. Ltd. began as a humble initiative to connect local farmers with broader markets. Today, under the brand <strong>Nutri Gate</strong>, we are a global name in the agro-food industry, known for our unwavering commitment to quality.
             </p>
             <p className="text-lg text-stone-700 leading-relaxed">
               Our journey is rooted in the belief that food should be pure, nutritious, and ethically sourced. We work directly with over 5,000 farmers, ensuring they get fair prices while our customers get the freshest produce.
             </p>
           </div>
           <div className="order-1 md:order-2 relative">
             <img src="https://picsum.photos/id/163/800/800" alt="Founder in field" className="rounded-2xl shadow-2xl w-full" />
             <div className="absolute bottom-0 left-0 bg-white p-6 rounded-tr-2xl max-w-xs shadow-lg hidden md:block">
               <p className="font-serif italic text-stone-800">"We don't just sell rice; we deliver a promise of health and tradition."</p>
             </div>
           </div>
        </div>
      </div>

      {/* Vision Mission */}
      <div className="bg-stone-900 text-white py-20">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12">
          <div className="bg-stone-800 p-10 rounded-2xl border border-stone-700">
            <h3 className="font-serif text-3xl font-bold text-secondary mb-4">Our Mission</h3>
            <p className="text-stone-300 leading-relaxed text-lg">
              To provide wholesome, high-quality agricultural products to households globally while empowering the farming community through sustainable practices and fair trade.
            </p>
          </div>
          <div className="bg-stone-800 p-10 rounded-2xl border border-stone-700">
            <h3 className="font-serif text-3xl font-bold text-secondary mb-4">Our Vision</h3>
            <p className="text-stone-300 leading-relaxed text-lg">
              To be the world's most trusted partner in the agri-food sector, recognized for our innovation, quality standards, and ethical business conduct.
            </p>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-stone-900">Core Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: 'Integrity', desc: 'We conduct our business with absolute transparency and honesty.' },
             { title: 'Quality', desc: 'We never compromise on the purity and safety of our products.' },
             { title: 'Sustainability', desc: 'We adopt eco-friendly practices to protect our planet for future generations.' }
           ].map((val, idx) => (
             <div key={idx} className="text-center p-8 bg-stone-50 rounded-xl hover:shadow-lg transition-shadow">
               <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                 {idx + 1}
               </div>
               <h3 className="font-bold text-xl mb-3 text-stone-900">{val.title}</h3>
               <p className="text-stone-600">{val.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default About;