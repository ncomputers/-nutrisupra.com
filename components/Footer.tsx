import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import { Page } from '../types';

interface FooterProps {
  setPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-stone-900 font-bold text-xl">
                N
              </div>
              <span className="font-serif font-bold text-2xl text-white">{COMPANY_INFO.brandName}</span>
            </div>
            <p className="text-stone-400 mb-6 leading-relaxed">
              Delivering the finest quality agricultural products from our farms to your plate. Committed to purity, health, and taste.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-secondary hover:text-stone-900 transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', val: Page.HOME },
                { label: 'About Company', val: Page.ABOUT },
                { label: 'Our Products', val: Page.PRODUCTS },
                { label: 'Quality Assurance', val: Page.QUALITY },
                { label: 'Contact Us', val: Page.CONTACT }
              ].map((link) => (
                <li key={link.label}>
                  <button 
                    onClick={() => setPage(link.val)}
                    className="hover:text-secondary transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-serif text-lg font-bold mb-6">Our Offerings</h3>
            <ul className="space-y-3">
              <li>Basmati Rice</li>
              <li>Non-Basmati Rice</li>
              <li>Pulses & Dals</li>
              <li>Whole Grains</li>
              <li>Organic Spices</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-serif text-lg font-bold mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-secondary shrink-0 mt-1" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-secondary shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white">{COMPANY_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-secondary shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">{COMPANY_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name} All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;