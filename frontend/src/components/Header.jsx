import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Applications', href: '#applications' },
    { name: 'News', href: '#news' },
    { name: 'Programs', href: '#programs' },
    { name: 'About', href: '#about' },
    { name: 'Schools', href: '#school-map' }
  ];

  const scrollToSection = (href) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#0A3D62] rounded-lg flex items-center justify-center">
              <span className="text-[#FFC312] font-bold text-xl">DP</span>
            </div>
            <div>
              <div className="font-bold text-[#0A3D62] text-lg leading-tight">Dinas Pendidikan</div>
              <div className="text-xs text-gray-600">Kabupaten Ponorogo</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-gray-700 hover:text-[#0A3D62] font-medium transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFC312] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <Button
            className="hidden lg:inline-flex bg-[#0A3D62] text-white hover:bg-[#0A3D62]/90 transition-all duration-300"
            onClick={() => scrollToSection('#applications')}
          >
            Portal Login
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#0A3D62]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-gray-700 hover:text-[#0A3D62] font-medium transition-colors duration-300 py-2"
              >
                {link.name}
              </a>
            ))}
            <Button
              className="bg-[#0A3D62] text-white hover:bg-[#0A3D62]/90 w-full"
              onClick={() => scrollToSection('#applications')}
            >
              Portal Login
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};