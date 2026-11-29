import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ArrowUp, MessageCircle } from 'lucide-react';
import './App.css';
import Hero from './sections/hero';
import Pricing from './sections/pricing';
import About from './sections/about';
import Service from './sections/service';
import Workflow from './sections/workflow';
import Faq from './sections/faq';
import Contact from './sections/contact';
import Footer from './sections/footer';

const NAV_ITEMS = [
  { num: '01', label: 'Home', href: '#home' },
  { num: '02', label: 'About', href: '#about' },
  { num: '03', label: 'Workflow', href: '#workflow' },
  { num: '04', label: 'Services', href: '#services' },
  { num: '05', label: 'Pricing', href: '#pricing' },
];

const WHATSAPP_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis Anda
const WHATSAPP_MESSAGE =
  'Halo Tokito Studio, saya tertarik berdiskusi mengenai pembuatan website.';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Kunci scroll body saat side drawer mobile terbuka
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <div className="min-h-screen bg-primary text-primary">
      {/* Sticky Responsive Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-black/10 bg-primary/85 shadow-sm backdrop-blur-md'
            : 'bg-primary'
        }`}
      >
        <nav
          aria-label="Main Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            Tokito<span className="text-green-600">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 text-sm font-medium text-navbar lg:flex lg:gap-8 lg:text-base">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative py-1 transition-colors duration-200 hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-green-600 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA + Mobile Hamburger Button */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="btn-primary hidden items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold text-secondary transition-all duration-300 hover:bg-third hover:text-primary sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-side-drawer"
              aria-label="Buka menu navigasi"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/15 transition active:scale-95 hover:bg-black/5 lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile & Tablet Side Drawer Overlay + Panel */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Backdrop Gelap */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
          className={`fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Slide-In Panel dari Samping Kanan */}
        <aside
          id="mobile-side-drawer"
          aria-label="Mobile Navigation"
          className={`fixed inset-y-0 right-0 flex w-[80vw] max-w-xs flex-col justify-between border-l border-black/10 bg-primary p-6 text-primary shadow-2xl transition-transform duration-300 ease-out sm:max-w-sm ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div>
            <div className="flex items-center justify-between border-b border-black/10 pb-5">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-extrabold tracking-tight"
              >
                Tokito<span className="text-green-600">.</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Tutup menu navigasi"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/15 transition active:scale-95 hover:bg-black/5"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Navigation Links */}
            <nav className="mt-6 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-navbar transition hover:bg-black/5 hover:text-primary"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="font-mono text-xs opacity-45">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-75"
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Drawer Footer CTA */}
          <div className="border-t border-black/10 pt-5">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-secondary transition active:scale-[0.99] hover:bg-third hover:text-primary"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={17} />
            </a>
            <p className="mt-3 text-center text-[11px] opacity-55">
              Konsultasi Proyek &bull; Tokito Studio
            </p>
          </div>
        </aside>
      </div>

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Workflow />
        <Service />
        <Pricing />
        <Faq />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons (Scroll to Top & WhatsApp) */}
      <div
        className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 transition-opacity duration-300 sm:bottom-7 sm:right-7 ${
          mobileMenuOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {/* Scroll to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll ke atas"
          className={`flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-primary/90 text-primary shadow-lg backdrop-blur-md transition-all duration-300 active:scale-95 hover:-translate-y-1 hover:bg-third sm:h-12 sm:w-12 ${
            showScrollTop
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          <ArrowUp size={20} />
        </button>

        {/* WhatsApp Floating Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat via WhatsApp"
          className="group flex h-12 items-center gap-2.5 rounded-full bg-emerald-600 px-4 text-white shadow-xl shadow-emerald-950/25 transition-all duration-300 active:scale-95 hover:-translate-y-1 hover:bg-emerald-500 sm:h-13 sm:px-5"
        >
          <MessageCircle size={22} className="shrink-0" />
          <span className="hidden text-sm font-semibold tracking-wide sm:inline">
            WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}

export default App;