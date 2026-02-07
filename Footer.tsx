import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { Mail, Phone, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const { language, isRTL } = useLanguage();
  const footerContent = content[language].footer;

  return (
    <footer className="bg-card text-card-foreground border-t border-border" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-primary font-serif mb-4">
              {language === 'en' ? 'Speaker' : 'المتحدث'}
            </h3>
            <p className="text-muted-foreground text-sm">
              {language === 'en'
                ? 'Professional public speaking and leadership training'
                : 'تدريب متخصص في الخطابة العامة والقيادة'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{language === 'en' ? 'Quick Links' : 'روابط سريعة'}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  {language === 'en' ? 'Home' : 'الرئيسية'}
                </a>
              </li>
              <li>
                <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  {language === 'en' ? 'About' : 'عني'}
                </a>
              </li>
              <li>
                <a href="/programs" className="text-muted-foreground hover:text-primary transition-colors">
                  {language === 'en' ? 'Programs' : 'البرامج'}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  {language === 'en' ? 'Contact' : 'اتصل'}
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold mb-4">{language === 'en' ? 'Policies' : 'السياسات'}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  {footerContent.links.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  {footerContent.links.terms}
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  {footerContent.links.refund}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{language === 'en' ? 'Contact' : 'اتصل'}</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                <a href="mailto:contact@trainersite.com" className="text-muted-foreground hover:text-primary transition-colors">
                  contact@trainersite.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-primary" />
                <a href="tel:+15551234567" className="text-muted-foreground hover:text-primary transition-colors">
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Social & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{footerContent.copyright}</p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
