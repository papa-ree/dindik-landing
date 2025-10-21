import React from 'react';
import { Facebook, Instagram, Youtube, Music, MapPin, Phone, Mail, QrCode } from 'lucide-react';
import { socialMediaData, contactData } from '../mockData';

const iconMap = {
  Facebook, Instagram, Youtube, Music
};

export const Footer = () => {
  const scrollToSection = (href) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0A3D62] text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#FFC312] rounded-lg flex items-center justify-center">
                <span className="text-[#0A3D62] font-bold text-xl">DP</span>
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">Dinas Pendidikan</div>
                <div className="text-sm text-white/80">Kab. Ponorogo</div>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Empowering smart and character-building education for the future generation of Ponorogo.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '#' },
                { name: 'Application Portal', href: '#applications' },
                { name: 'News & Updates', href: '#news' },
                { name: 'Programs', href: '#programs' },
                { name: 'School Map', href: '#school-map' }
              ].map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/80 hover:text-[#FFC312] transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FFC312] flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">{contactData.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#FFC312] flex-shrink-0" />
                <a href={`tel:${contactData.phone}`} className="text-white/80 hover:text-[#FFC312] transition-colors text-sm">
                  {contactData.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#FFC312] flex-shrink-0" />
                <a href={`mailto:${contactData.email}`} className="text-white/80 hover:text-[#FFC312] transition-colors text-sm">
                  {contactData.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media & QR */}
          <div>
            <h3 className="font-bold text-lg mb-6">Connect With Us</h3>
            <div className="flex gap-3 mb-6">
              {socialMediaData.map(social => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 hover:bg-[#FFC312] rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                    title={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
            
            <div className="bg-white p-3 rounded-lg inline-block">
              <QrCode className="w-24 h-24 text-[#0A3D62]" />
            </div>
            <p className="text-white/60 text-xs mt-2">WhatsApp Info Channel</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>
              © {new Date().getFullYear()} Dinas Pendidikan Kabupaten Ponorogo. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#FFC312] transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#FFC312] transition-colors duration-300">
                Public Information
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};