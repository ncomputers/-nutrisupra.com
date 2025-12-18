import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingBag } from 'lucide-react';
import { Page } from '../types';
import { COMPANY_INFO } from '../constants';

interface HeaderProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', value: Page.HOME },
    { label: 'About Us', value: Page.ABOUT },
    { label: 'Our Products', value: Page.PRODUCTS },
    { label: 'Quality', value: Page.QUALITY },
    { label: 'Gallery', value: Page.GALLERY },
    { label: 'Contact', value: Page.CONTACT },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setPage(Page.HOME)}
        >
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
            N
          </div>
          <div className={`flex flex-col ${isScrolled ? 'text-stone-800' : 'text-stone-800 md:text-white'}`}>
            <span className="font-serif font-bold text-xl leading-none tracking-wide">{COMPANY_INFO.brandName}</span>
            <span className="text-[10px] tracking-widest uppercase opacity-80">Nature's Best</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => setPage(link.value)}
              className={`text-sm font-semibold tracking-wide transition-colors ${
                currentPage === link.value 
                  ? 'text-secondary' 
                  : isScrolled ? 'text-stone-600 hover:text-primary' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
           <a 
            href={`tel:${COMPANY_INFO.phone}`}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
              isScrolled 
                ? 'border-primary text-primary hover:bg-primary hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-primary'
            }`}
          >
            <Phone size={16} />
            <span className="text-sm font-bold">Call Us</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden ${isScrolled ? 'text-stone-800' : 'text-stone-800'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-4 flex flex-col gap-4 border-t border-stone-100">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => {
                setPage(link.value);
                setIsMobileMenuOpen(false);
              }}
              className={`text-left text-lg font-medium p-2 border-b border-stone-50 ${
                currentPage === link.value ? 'text-primary' : 'text-stone-600'
              }`}
            >
              {link.label}
            </button>
          ))}
          <a 
            href={`tel:${COMPANY_INFO.phone}`}
            className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg mt-2"
          >
            <Phone size={18} />
            Call Now
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;