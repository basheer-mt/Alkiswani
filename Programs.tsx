import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { CheckCircle } from 'lucide-react';

export default function Programs() {
  const { language, isRTL } = useLanguage();
  const programsContent = content[language].programsPage;

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 font-serif">
              {programsContent.headline}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {programsContent.subheading}
            </p>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="space-y-20">
              {programsContent.programs.map((program, idx) => (
                <div key={idx} className="bg-background rounded-2xl overflow-hidden shadow-lg">
                  <div className="p-8 md:p-12">
                    {/* Program Header */}
                    <div className="mb-8">
                      <h2 className="text-4xl font-bold text-primary mb-4 font-serif">
                        {program.title}
                      </h2>
                      <div className="flex flex-col md:flex-row gap-6 text-lg">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">
                            {language === 'en' ? 'Duration:' : 'المدة:'}
                          </span>
                          <span className="text-muted-foreground">{program.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">
                            {language === 'en' ? 'Format:' : 'الصيغة:'}
                          </span>
                          <span className="text-muted-foreground">{program.format}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">
                            {language === 'en' ? 'Investment:' : 'الاستثمار:'}
                          </span>
                          <span className="text-secondary">{program.investment}</span>
                        </div>
                      </div>
                    </div>

                    {/* Overview */}
                    <div className="mb-8">
                      <p className="text-lg text-foreground/80 leading-relaxed">
                        {program.overview}
                      </p>
                    </div>

                    {/* What You Learn */}
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-foreground mb-4 font-serif">
                        {language === 'en' ? 'What You\'ll Learn' : 'ما ستتعلمه'}
                      </h3>
                      <ul className="space-y-3">
                        {program.whatYouLearn.map((item, i) => (
                          <li key={i} className="flex gap-3 items-start">
                            <CheckCircle className="text-primary flex-shrink-0 mt-1" size={20} />
                            <span className="text-foreground/80">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Who Should Attend */}
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-foreground mb-4 font-serif">
                        {language === 'en' ? 'Who Should Attend' : 'من يجب أن يحضر'}
                      </h3>
                      <p className="text-foreground/80 leading-relaxed">
                        {program.whoShouldAttend}
                      </p>
                    </div>

                    {/* Program Includes */}
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-foreground mb-4 font-serif">
                        {language === 'en' ? 'Program Includes' : 'البرنامج يتضمن'}
                      </h3>
                      <ul className="space-y-3">
                        {program.includes.map((item, i) => (
                          <li key={i} className="flex gap-3 items-start">
                            <CheckCircle className="text-secondary flex-shrink-0 mt-1" size={20} />
                            <span className="text-foreground/80">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Outcomes */}
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-foreground mb-4 font-serif">
                        {language === 'en' ? 'Expected Outcomes' : 'النتائج المتوقعة'}
                      </h3>
                      <ul className="space-y-3">
                        {program.outcomes.map((item, i) => (
                          <li key={i} className="flex gap-3 items-start">
                            <CheckCircle className="text-primary flex-shrink-0 mt-1" size={20} />
                            <span className="text-foreground/80">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Link href="/contact">
                      <Button className="btn-primary text-lg px-8 py-6">
                        {language === 'en' ? 'Schedule a Consultation' : 'احجز استشارة'}
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
              {language === 'en'
                ? 'Ready to Transform Your Communication?'
                : 'هل أنت مستعد لتحويل تواصلك؟'}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              {language === 'en'
                ? 'Choose the program that aligns with your goals and schedule your consultation.'
                : 'اختر البرنامج الذي يتوافق مع أهدافك واحجز استشارتك.'}
            </p>
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 font-semibold">
                {language === 'en'
                  ? 'Book Your Free Consultation'
                  : 'احجز استشارتك المجانية'}
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
