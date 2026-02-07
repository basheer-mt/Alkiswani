import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function About() {
  const { language, isRTL } = useLanguage();
  const aboutContent = content[language].about;

  const trainerImageUrl = 'https://private-us-east-1.manuscdn.com/sessionFile/SqCUkRxyWDvdEyGLMYsXsi/sandbox/aP75U8CsSxNw8UIW1VE7Wc-img-2_1770421479000_na1fn_dHJhaW5lci1wb3J0cmFpdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvU3FDVWtSeHlXRHZkRXlHTE1Zc1hzaS9zYW5kYm94L2FQNzVVOENzU3hOdzhVSVcxVkU3V2MtaW1nLTJfMTc3MDQyMTQ3OTAwMF9uYTFmbl9kSEpoYVc1bGNpMXdiM0owY21GcGRBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=m0YpVDigwOFSJJd8Ve2bQHAGuubskBjdgS3cEo5fYQQIJnbF1L4~tEzRTeVslZrIkkU5loUzVJf5B-w2iHSuxGzDZUcLyRuHsaYg8PICW-JsyTa8g7Pkau-xYDFhEddj9lGn09gPcQ8wOY9VwwveZwDIB3G4J7VkiP6lhTK7cVxXxBdJIFG~42WDfZZxDD6tMI2i37CcPaqHTSwwMIR~Z-QSaogE4eZcOO8A-drLHq8~eELsQGtfhfdgIOmamFk6v5Ody58H6VtWJcqD7-qjvJu2ZzXB~r7ifD-JoqAv7v28ZmxwuX7jtOtjlmd3MMdIZQB~i4ZT5il3TO~mzjd~gw__';

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 font-serif">
              {aboutContent.headline}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {aboutContent.subheading}
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-8 font-serif">
                  {aboutContent.story.title}
                </h2>
                <div className="space-y-6">
                  {aboutContent.story.paragraphs.map((para, idx) => (
                    <p key={idx} className="text-foreground/80 leading-relaxed text-lg">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-80 h-96 rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={trainerImageUrl}
                    alt="Trainer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials Section */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
                {aboutContent.credentials.title}
              </h2>
              <div className="w-24 h-1 bg-primary rounded-full mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aboutContent.credentials.items.map((cred, idx) => (
                <div key={idx} className="warm-card">
                  <h3 className="text-xl font-bold text-primary mb-3 font-serif">
                    {cred.title}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {cred.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
                {aboutContent.philosophy.title}
              </h2>
              <div className="w-24 h-1 bg-primary rounded-full mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {aboutContent.philosophy.points.map((point, idx) => (
                <div key={idx} className="bg-background rounded-xl p-8 border-l-4 border-primary">
                  <h3 className="text-2xl font-bold text-primary mb-3 font-serif">
                    {point.title}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {point.description}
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
