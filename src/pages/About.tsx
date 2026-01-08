import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Heart, Award, Users } from "lucide-react";
import gallery5 from "@/assets/gallery-5.jpg";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "PRECISION",
      description: "Every shoe is treated with meticulous attention to detail.",
    },
    {
      icon: Heart,
      title: "PASSION",
      description: "We love sneakers as much as you do. It shows in our work.",
    },
    {
      icon: Award,
      title: "QUALITY",
      description: "Only premium products and proven techniques are used.",
    },
    {
      icon: Users,
      title: "COMMUNITY",
      description: "Building relationships with sneaker lovers across Johannesburg.",
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-medium text-sm tracking-widest uppercase">About Us</span>
              <h1 className="font-display text-5xl md:text-6xl mt-2 mb-6 tracking-wide">
                THE STORY BEHIND
                <br />
                <span className="text-primary">THEMBANI</span>
              </h1>
              <p className="text-secondary-foreground/80 text-lg leading-relaxed mb-6">
                Thembani Shoe Cleaning Services was born from a simple passion: the love for clean, fresh sneakers. 
                Based in Johannesburg, South Africa, we've made it our mission to give every pair of shoes the premium care they deserve.
              </p>
              <p className="text-secondary-foreground/70 leading-relaxed">
                What started as a side hustle has grown into a trusted service for sneaker enthusiasts across the city. 
                We believe that a clean pair of kicks can boost your confidence and complete any outfit.
              </p>
            </div>
            <div className="relative">
              <img
                src={gallery5}
                alt="Thembani, the owner, at work cleaning shoes"
                className="rounded-2xl shadow-hover w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto text-center max-w-4xl">
          <span className="text-primary font-medium text-sm tracking-widest uppercase">Our Mission</span>
          <h2 className="font-display text-4xl md:text-5xl mt-2 mb-6 tracking-wide">
            REVIVING SNEAKERS, ONE PAIR AT A TIME
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We're on a mission to provide Johannesburg with professional, affordable, and convenient shoe cleaning services. 
            Whether it's your everyday kicks or a prized collection piece, we treat every shoe with the same level of care and expertise.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-medium text-sm tracking-widest uppercase">Our Values</span>
            <h2 className="font-display text-4xl md:text-5xl mt-2 tracking-wide">WHAT DRIVES US</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-card p-8 rounded-xl text-center hover:shadow-hover transition-all duration-300">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-xl mb-3 tracking-wide">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container-custom mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-4 tracking-wide">
            LET'S WORK <span className="text-primary">TOGETHER</span>
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Ready to give your sneakers the care they deserve? Get in touch with us today!
          </p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contact">
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default About;
