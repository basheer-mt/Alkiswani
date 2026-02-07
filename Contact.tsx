import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Mail, Phone, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const { language, isRTL } = useLanguage();
  const contactContent = content[language].contact;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    role: '',
    interest: '',
    time: '',
    message: '',
    agree: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.agree) {
      toast.error(language === 'en' ? 'Please fill in all required fields' : 'يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    toast.success(language === 'en' ? 'Thank you! We\'ll be in touch soon.' : 'شكراً! سنتواصل معك قريباً.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      organization: '',
      role: '',
      interest: '',
      time: '',
      message: '',
      agree: false,
    });
  };

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 font-serif">
              {contactContent.headline}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {contactContent.subheading}
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="max-w-2xl mx-auto">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-2 font-serif">
                  {contactContent.form.title}
                </h2>
                <p className="text-foreground/80">
                  {contactContent.form.description}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.name} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.email} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.phone}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Organization */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.organization}
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.role}
                  </label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Interest */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.interest}
                  </label>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">{language === 'en' ? 'Select an option' : 'اختر خياراً'}</option>
                    <option value="presence">{contactContent.form.fields.interests.presence}</option>
                    <option value="speaking">{contactContent.form.fields.interests.speaking}</option>
                    <option value="leadership">{contactContent.form.fields.interests.leadership}</option>
                    <option value="other">{contactContent.form.fields.interests.other}</option>
                  </select>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.time}
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">{language === 'en' ? 'Select a time' : 'اختر وقتاً'}</option>
                    <option value="morning">{contactContent.form.fields.times.morning}</option>
                    <option value="afternoon">{contactContent.form.fields.times.afternoon}</option>
                    <option value="evening">{contactContent.form.fields.times.evening}</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {contactContent.form.fields.message}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                {/* Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                  <label className="text-sm text-foreground/80">
                    {contactContent.form.checkbox} *
                  </label>
                </div>

                {/* Submit */}
                <Button type="submit" className="btn-primary w-full text-lg py-6">
                  {contactContent.form.submit}
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-20 bg-background">
          <div className="container">
            <h2 className="text-4xl font-bold text-foreground mb-12 font-serif text-center">
              {contactContent.contactInfo.title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Email */}
              <div className="warm-card text-center">
                <Mail className="text-primary mx-auto mb-4" size={40} />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {language === 'en' ? 'Email' : 'البريد الإلكتروني'}
                </h3>
                <a href="mailto:contact@trainersite.com" className="text-primary hover:underline">
                  {contactContent.contactInfo.email}
                </a>
              </div>

              {/* Phone */}
              <div className="warm-card text-center">
                <Phone className="text-primary mx-auto mb-4" size={40} />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {language === 'en' ? 'Phone' : 'الهاتف'}
                </h3>
                <a href="tel:+15551234567" className="text-primary hover:underline">
                  {contactContent.contactInfo.phone}
                </a>
              </div>

              {/* Hours */}
              <div className="warm-card text-center">
                <Clock className="text-primary mx-auto mb-4" size={40} />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {language === 'en' ? 'Office Hours' : 'ساعات العمل'}
                </h3>
                <p className="text-foreground/80 text-sm">
                  {contactContent.contactInfo.hours}
                </p>
                <p className="text-muted-foreground text-sm mt-2">
                  {contactContent.contactInfo.response}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-card">
          <div className="container max-w-3xl">
            <h2 className="text-4xl font-bold text-foreground mb-12 font-serif text-center">
              {contactContent.faq.title}
            </h2>

            <div className="space-y-6">
              {contactContent.faq.items.map((item, idx) => (
                <div key={idx} className="bg-background rounded-lg p-6 border border-border">
                  <h3 className="text-lg font-semibold text-primary mb-3">
                    {item.q}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
