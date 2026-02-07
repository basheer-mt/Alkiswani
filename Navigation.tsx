import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { Menu, X } from 'lucide-react';
import { Link } from 'wouter';

export default function Navigation() {
  const { language, setLanguage, isRTL } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const navContent = content[language].nav;

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: navContent.home, href: '/' },
    { label: navContent.about, href: '/about' },
    { label: navContent.programs, href: '/programs' },
    { label: navContent.contact, href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <div className="text-2xl font-bold text-primary font-serif">
            {language === 'en' ? 'Speaker' : 'المتحدث'}
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Language Toggle & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="px-3 py-1 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:opacity-80 transition-all duration-200"
          >
            {language === 'en' ? 'العربية' : 'English'}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border" dir={isRTL ? 'rtl' : 'ltr'}>
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
