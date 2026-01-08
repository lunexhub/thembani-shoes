import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Droplets, Palette, Sun, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import heroBg from "@/assets/hero-bg.jpg";
import gallery1 from "@/assets/gallery-1.jpg";

const Index = () => {
  const services = [
    {
      icon: Droplets,
      title: "NORMAL WASH",
      description: "Deep cleaning for all types of sneakers. We remove dirt, stains, and restore freshness to your kicks.",
    },
    {
      icon: Palette,
      title: "COLOR RESTORING",
      description: "Bring back the vibrant colors of your faded sneakers with our professional color restoration service.",
    },
    {
      icon: Sun,
      title: "UNYELLOWING",
      description: "Remove yellowing from soles and midsoles. Get your whites looking brand new again.",
    },
    {
      icon: Sparkles,
      title: "SUEDE CLEANING",
      description: "Specialized care for delicate suede materials. We restore the texture and appearance of your suede shoes.",
    },
  ];

  const features = [
    "Professional grade cleaning products",
    "Fast turnaround time",
    "Affordable pricing",
    "Pickup & delivery available",
    "Satisfaction guaranteed",
    "All sneaker brands welcome",
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center justify-center pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/60 to-secondary" />
        
        <div className="container-custom mx-auto px-4 relative z-10 text-center py-20">
          <div className="animate-slide-up">
            <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              Johannesburg's Premier Shoe Cleaning Service
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-6 tracking-wide leading-tight">
              BRING YOUR KICKS
              <br />
              <span className="text-primary">BACK TO LIFE</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Professional shoe cleaning, color restoration, and sneaker care services. 
              We treat every pair like our own.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <a href="https://wa.me/27663242611" target="_blank" rel="noopener noreferrer">
                  Book Now on WhatsApp
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link to="/gallery">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/40 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Brand Logos */}
      <section className="py-8 bg-background border-y border-border overflow-hidden">
        <div className="relative w-full">
          <div className="flex animate-scroll gap-12 md:gap-16 items-center whitespace-nowrap">
            {/* First set of logos */}
            <div className="flex gap-12 md:gap-16 items-center flex-shrink-0">
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png"
                alt="Nike"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png"
                alt="Adidas"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png"
                alt="Puma"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Vans-Logo.png"
                alt="Vans"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Reebok-Logo.png"
                alt="Reebok"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <div className="h-8 md:h-12 flex items-center">
                <span className="text-2xl md:text-4xl font-display font-bold text-muted-foreground">CAVELLA</span>
              </div>
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex gap-12 md:gap-16 items-center flex-shrink-0">
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png"
                alt="Nike"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png"
                alt="Adidas"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png"
                alt="Puma"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Vans-Logo.png"
                alt="Vans"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Reebok-Logo.png"
                alt="Reebok"
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
              <div className="h-8 md:h-12 flex items-center">
                <span className="text-2xl md:text-4xl font-display font-bold text-muted-foreground">CAVELLA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-medium text-sm tracking-widest uppercase">What We Offer</span>
            <h2 className="font-display text-4xl md:text-5xl mt-2 tracking-wide">OUR SERVICES</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-medium text-sm tracking-widest uppercase">Why Choose Us</span>
              <h2 className="font-display text-4xl md:text-5xl mt-2 mb-6 tracking-wide">
                TRUSTED BY SNEAKER LOVERS
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                At Thembani Shoe Cleaning Services, we understand the value of your sneaker collection. 
                Our team uses premium cleaning products and proven techniques to restore your shoes to their former glory.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <Button variant="default" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src={gallery1}
                alt="Before and after shoe cleaning"
                className="rounded-2xl shadow-hover w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-brand">
                <p className="font-display text-4xl">500+</p>
                <p className="text-sm text-primary-foreground/80">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container-custom mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-4 tracking-wide">
            READY TO CLEAN YOUR <span className="text-primary">KICKS</span>?
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Get in touch with us today. We offer pickup and delivery services across Johannesburg.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <a href="https://wa.me/27663242611" target="_blank" rel="noopener noreferrer">
                WhatsApp Us Now
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="outline" size="xl" className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary" asChild>
              <Link to="/contact">Contact Page</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
