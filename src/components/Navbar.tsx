import React from 'react';
import { Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <Phone size={14} /> {SCHOOL_INFO.contact.phone}
            </span>
            <span className="flex items-center gap-2">
              <Mail size={14} /> {SCHOOL_INFO.contact.email}
            </span>
          </div>
          <span className="flex items-center gap-2">
            <MapPin size={14} /> {SCHOOL_INFO.location}
          </span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-2xl">
              B
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-primary leading-tight">
                BrightFuture
              </h1>
              <p className="text-xs text-slate-500 font-medium tracking-widest uppercase">
                Academy
              </p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-primary font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#admissions"
              className="bg-accent text-primary font-bold px-6 py-2.5 rounded-full hover:bg-opacity-90 transition-all shadow-sm"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 transition-all duration-300 ease-in-out overflow-hidden",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary rounded-md"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-3">
            <a
              href="#admissions"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-primary text-white font-bold py-3 rounded-lg"
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
