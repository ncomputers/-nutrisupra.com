import React from 'react';
import { CheckCircle } from 'lucide-react';

const Quality: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest mb-2 block">Our Promise</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-6">Uncompromised Quality</h1>
          <p className="text-lg text-stone-600">
            At Nutri Gate, quality isn't just a department; it's our way of life. Every grain goes through a rigorous multi-step cleaning and grading process.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-4 gap-4 mb-20">
          {[
            { step: '01', title: 'Sourcing', desc: 'Procured from certified organic farms.' },
            { step: '02', title: 'Cleaning', desc: 'Automated removal of impurities.' },
            { step: '03', title: 'Grading', desc: 'Sorting by size, color, and texture.' },
            { step: '04', title: 'Packaging', desc: 'Hygienic packing to seal freshness.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 relative overflow-hidden group">
               <span className="absolute -right-4 -top-4 text-9xl font-bold text-stone-50 group-hover:text-stone-100 transition-colors">{item.step}</span>
               <div className="relative z-10">
                 <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                 <p className="text-stone-600">{item.desc}</p>
               </div>
            </div>
          ))}
        </div>

        {/* Certifications Image/Graphic Replacement */}
        <div className="bg-stone-900 rounded-3xl p-8 md:p-16 text-white grid md:grid-cols-2 gap-12 items-center">
           <div>
             <h2 className="font-serif text-3xl font-bold mb-6 text-secondary">Certified Excellence</h2>
             <p className="text-stone-400 mb-8">
               Our facilities are certified by leading global food safety organizations. We adhere to strict protocols to ensure every pack is safe for your family.
             </p>
             <ul className="space-y-4">
               {['ISO 22000:2018 Certified', 'HACCP Compliant', 'FSSAI Approved', 'Organic Certified'].map((cert, idx) => (
                 <li key={idx} className="flex items-center gap-3">
                   <CheckCircle className="text-green-500" />
                   <span className="font-bold">{cert}</span>
                 </li>
               ))}
             </ul>
           </div>
           <div className="grid grid-cols-2 gap-4">
             {/* Placeholders for Certification Logos */}
             <div className="bg-white p-4 rounded-xl h-32 flex items-center justify-center">
               <span className="text-stone-400 font-bold text-xl">FSSAI</span>
             </div>
             <div className="bg-white p-4 rounded-xl h-32 flex items-center justify-center">
               <span className="text-stone-400 font-bold text-xl">ISO</span>
             </div>
             <div className="bg-white p-4 rounded-xl h-32 flex items-center justify-center">
               <span className="text-stone-400 font-bold text-xl">HACCP</span>
             </div>
             <div className="bg-white p-4 rounded-xl h-32 flex items-center justify-center">
               <span className="text-stone-400 font-bold text-xl">ORGANIC</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Quality;