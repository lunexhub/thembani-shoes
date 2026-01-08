import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-custom mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-3xl text-primary">THEMBANI</h3>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed">
              Professional shoe cleaning services in Johannesburg. We bring your kicks back to life with expert care and premium products.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-xl tracking-wide">QUICK LINKS</h4>
            <nav className="flex flex-col gap-2">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Gallery", path: "/gallery" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-secondary-foreground/70 hover:text-primary transition-colors duration-300 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-display text-xl tracking-wide">OUR SERVICES</h4>
            <ul className="flex flex-col gap-2 text-sm text-secondary-foreground/70">
              <li>Normal Wash</li>
              <li>Color Restoring</li>
              <li>Unyellowing</li>
              <li>Suede Cleaning</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-xl tracking-wide">CONTACT US</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="tel:+27663242611"
                className="flex items-center gap-3 text-secondary-foreground/70 hover:text-primary transition-colors duration-300"
              >
                <Phone className="w-4 h-4 text-primary" />
                066 324 2611
              </a>
              <a
                href="mailto:s.thembani07@gmail.com"
                className="flex items-center gap-3 text-secondary-foreground/70 hover:text-primary transition-colors duration-300"
              >
                <Mail className="w-4 h-4 text-primary" />
                s.thembani07@gmail.com
              </a>
              <div className="flex items-center gap-3 text-secondary-foreground/70">
                <MapPin className="w-4 h-4 text-primary" />
                Johannesburg, South Africa
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://facebook.com/thembanishoecleaning"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
              >
                <Facebook className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
              <a
                href="https://instagram.com/thembanishoecleaning"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
              >
                <Instagram className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-secondary-foreground/10 text-center">
          <p className="text-secondary-foreground/50 text-sm">
            © {new Date().getFullYear()} Thembani Shoe Cleaning Services. All rights reserved. | Built by{" "}
            <a
              href="https://www.lunexweb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-colors"
            >
              Lunexweb
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
