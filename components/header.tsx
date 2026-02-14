"use client";

import React from "react"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12.04 2C6.49 2 2 6.49 2 12.04c0 1.96.53 3.87 1.54 5.54L2 22l4.54-1.5a10.02 10.02 0 0 0 5.5 1.54h.01c5.55 0 10.04-4.49 10.04-10.04C22.09 6.49 17.6 2 12.04 2Zm0 18.2h-.01a8.24 8.24 0 0 1-4.2-1.16l-.3-.18-2.7.9.9-2.62-.2-.3a8.2 8.2 0 1 1 6.51 3.36Zm4.75-6.02c-.26-.13-1.55-.76-1.79-.85-.24-.09-.41-.13-.59.13-.17.26-.68.85-.84 1.02-.15.17-.3.2-.56.07-.26-.13-1.08-.4-2.06-1.28-.76-.68-1.28-1.52-1.43-1.78-.15-.26-.02-.4.12-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.46-.06-.13-.59-1.41-.8-1.93-.21-.5-.42-.43-.59-.43-.15 0-.33-.02-.5-.02-.17 0-.43.07-.65.33-.22.26-.85.83-.85 2.02 0 1.19.87 2.35.99 2.51.13.17 1.7 2.59 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.55-.63 1.77-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.18-.5-.31Z"
      />
    </svg>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#home", label: "الرئيسية" },
    { href: "#about", label: "من حنا" },
    { href: "#products", label: "محاصيلنا" },
    { href: "#branches", label: "فروعنا" },
    { href: "#faq", label: "أسئلة شائعة" },
    { href: "#contact", label: "كلمنا" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={(e) => scrollToSection(e, "#home")} className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="شعار 44X"
              className="w-8 h-8"
            />
            <div className="flex flex-col">
              <span className="font-bold text-primary text-lg leading-tight">فورتي فور إكس</span>
              <span className="text-xs text-primary/50 mt-1">FORTY FOUR X</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-primary hover:text-accent transition-colors font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/966559908074"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary/70 hover:text-accent transition-colors text-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span dir="ltr">+966 55 990 8074</span>
            </a>
            <a
              href="https://qr.finedinemenu.com/44x-drive-thru"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6">
                المنيو
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="القائمة"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 pt-4">
            <div className="flex flex-col gap-4 bg-secondary/20 rounded-2xl p-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-primary hover:text-accent transition-colors font-medium"
                  onClick={(e) => scrollToSection(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-secondary/50">
                <a
                  href="https://wa.me/966559908074"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-accent font-medium mb-4"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span dir="ltr">+966 55 990 8074</span>
                </a>
                <a
                  href="https://qr.finedinemenu.com/44x-drive-thru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full w-full">
                    المنيو
                  </Button>
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
