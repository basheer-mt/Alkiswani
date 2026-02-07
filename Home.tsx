import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  const { language, isRTL } = useLanguage();
  const homeContent = content[language];

  const heroImageUrl = 'https://private-us-east-1.manuscdn.com/sessionFile/SqCUkRxyWDvdEyGLMYsXsi/sandbox/aP75U8CsSxNw8UIW1VE7Wc-img-1_1770421478000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvU3FDVWtSeHlXRHZkRXlHTE1Zc1hzaS9zYW5kYm94L2FQNzVVOENzU3hOdzhVSVcxVkU3V2MtaW1nLTFfMTc3MDQyMTQ3ODAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=bHV9UNkGykFReCc7W4boej9Pfv62bLeUvItLsCBnOiCSLSC6ggsq3K4H3QmS0x1F877ZmSTQRq6FMm7y3-MFOsEQ1rMhbHIg7mTF54EHNXVjNMYiWd4uiqjGcrhkRBQDyfaF-hD1CBUtyGTlohlVWzObdvdkIRLfoJMI9ad7jlGPwaXQrCL-IiSi0ZZTftCRiuVwA7GFL9OjcpSfR68I8RhMZr9z92s2ZI4RR-LrB9TS-Xz1OQpx~fbhmDYPjKD55dbdbcqX3yC9dgNflXn6Bv2xsEOTpBS0fFX4kTi9LZRu-LgcZPBNs3O4Nkej57N82mlPpt0tlH2FLI3g1tXJfA__';
  const leadershipImageUrl = 'https://private-us-east-1.manuscdn.com/sessionFile/SqCUkRxyWDvdEyGLMYsXsi/sandbox/aP75U8CsSxNw8UIW1VE7Wc-img-3_1770421474000_na1fn_bGVhZGVyc2hpcC10cmFpbmluZy12aXN1YWw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvU3FDVWtSeHlXRHZkRXlHTE1Zc1hzaS9zYW5kYm94L2FQNzVVOENzU3hOdzhVSVcxVkU3V2MtaW1nLTNfMTc3MDQyMTQ3NDAwMF9uYTFmbl9iR1ZoWkdWeWMyaHBjQzEwY21GcGJtbHVaeTEyYVhOMVlXdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=vFAMd1FG6Tr8BZcCEDicJOjCcZ3oFmQUnZVvG2vFch6W0JtRTmIbSzu9yAt2-Pz2F7XnSUmtE1dVVo3k9CaII-ol1BscD7cFs8MYpOUV6TsP4fnRTGwTvLX4by~BNCo9~~ZcSSI6eOETIzNg5cTew2Mu7kMfglBAerAPjbURRbe7Fe4JkvVgNl8gPOetqUGL6~-tIPq46U8YpECbcYwHnemfzAWJL3RhB8OJ-~qINKw1VxLcQsZdqyv61SDjckfGTL2txNeZ1gt0YJteDYObm3HciQLRac3vAkJ36Zi313gUiod601oYGMRmqB3LZNO~5h7cc1oQ9t1-0tAA5p3d8Q__';
  const testimonialBgUrl = 'https://private-us-east-1.manuscdn.com/sessionFile/SqCUkRxyWDvdEyGLMYsXsi/sandbox/aP75U8CsSxNw8UIW1VE7Wc-img-4_1770421480000_na1fn_dGVzdGltb25pYWwtYmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvU3FDVWtSeHlXRHZkRXlHTE1Zc1hzaS9zYW5kYm94L2FQNzVVOENzU3hOdzhVSVcxVkU3V2MtaW1nLTRfMTc3MDQyMTQ4MDAwMF9uYTFmbl9kR1Z6ZEdsdGIyNXBZV3d0WW1jLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=DJUYXfBL-7lG-r078kP1FK91KwUKVwS4NwKOeGQrPvgDAa44jDIiodWmrR2vl7gto4TBcKfQ4wgFf30Lb7s6meKhsilfhnDMLm0ywuktLOaI8IvY~TXC0m26v5BZ4GyaLSqyIdl0Yj4vKgVRKw0XqBXNjYONiWPaHMurXDAb10SYr9Btcgz9wMlc8CelGsssJ~KdREhR9x9LENpshOb4HbpFi0Pm0i4dCaK3c8mV7MgBRN0zvH3SE~DpNI0kWRsnnPsoFFoPal56SwNmo4MdOtra9Dxpk0rP6YYpHlEbpdKZdhJnVQAeTC6g69kyP4~-g2x~BrAY8iW~pyS7mQtBIw__';

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${heroImageUrl}')`,
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          <div className="container relative z-10">
            <div className={`max-w-2xl ${isRTL ? 'ml-auto' : ''}`}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-serif leading-tight">
                {homeContent.hero.headline}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                {homeContent.hero.subheading}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="btn-primary text-lg px-8 py-6">
                    {homeContent.hero.cta}
                  </Button>
                </Link>
                <Link href="/programs">
                  <Button variant="outline" className="text-lg px-8 py-6 bg-white/10 text-white border-white hover:bg-white/20">
                    {homeContent.hero.ctaSecondary}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
                {homeContent.whyChoose.headline}
              </h2>
              <div className="w-24 h-1 bg-primary rounded-full mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {homeContent.whyChoose.cards.map((card, idx) => (
                <div key={idx} className="warm-card">
                  <h3 className="text-2xl font-bold text-primary mb-3 font-serif">
                    {card.title}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
                {homeContent.programs.headline}
              </h2>
              <p className="text-xl text-muted-foreground mb-4">
                {homeContent.programs.subheading}
              </p>
              <div className="w-24 h-1 bg-primary rounded-full mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {homeContent.programs.cards.map((program, idx) => (
                <div key={idx} className="bg-background rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-primary mb-2 font-serif">
                          {program.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{program.duration}</p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-secondary mb-4">
                      {program.format}
                    </p>
                    <p className="text-foreground/80 mb-6 leading-relaxed">
                      {program.description}
                    </p>
                    <Link href="/programs">
                      <Button className="btn-primary w-full">
                        {program.cta}
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          className="py-20 bg-cover bg-center relative"
          style={{
            backgroundImage: `url('${testimonialBgUrl}')`,
          }}
        >
          <div className="absolute inset-0 bg-white/80"></div>
          <div className="container relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
                {homeContent.testimonials.headline}
              </h2>
              <div className="w-24 h-1 bg-primary rounded-full mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {homeContent.testimonials.items.map((testimonial, idx) => (
                <div key={idx} className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <p className="text-foreground/80 mb-6 italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="border-t border-border pt-4">
                    <p className="font-semibold text-foreground">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.title}
                    </p>
                    <p className="text-sm text-primary font-medium">
                      {testimonial.company}
                    </p>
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
              {homeContent.cta.headline}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              {homeContent.cta.subheading}
            </p>
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 font-semibold">
                {homeContent.cta.button}
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
