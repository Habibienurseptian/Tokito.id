"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebook,
    faLinkedin,
    faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import {
    faLocationDot,
    faEnvelope,
    faPhone,
} from "@fortawesome/free-solid-svg-icons";

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Workflow", href: "#workflow" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
];

const SOCIAL_LINKS = [
    { label: "Facebook", href: "https://facebook.com", icon: faFacebook },
    { label: "LinkedIn", href: "https://linkedin.com", icon: faLinkedin },
    { label: "Instagram", href: "https://instagram.com", icon: faInstagram },
];

export default function FooterSection() {
    return (
        <footer className="border-t border-gray-800 bg-slate-950 px-4 pb-8 pt-14 text-gray-400 sm:px-6 sm:pt-16">
            <div className="mx-auto max-w-6xl">
                
                {/* Grid Content Utama Footer */}
                <div className="grid grid-cols-1 gap-10 border-b border-gray-800/80 pb-12 sm:grid-cols-2 md:grid-cols-4">
                    
                    {/* Kolom 1: Brand / Tentang Singkat */}
                    <div className="sm:col-span-2">
                        <a
                            href="#home"
                            className="inline-block text-xl font-bold tracking-wider text-secondary"
                        >
                            Tokito<span className="text-sky-500">.</span>
                        </a>

                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
                            Studio digital dan pengembangan web berkinerja tinggi. 
                            Membantu bisnis serta UMKM bertransformasi lewat rekayasa kode bersih dan desain yang presisi.
                        </p>

                        {/* Social Media Links */}
                        <div className="mt-6 flex flex-wrap gap-3">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-slate-900 text-gray-300 transition duration-300 hover:border-primary hover:bg-primary hover:text-secondary"
                                >
                                    <FontAwesomeIcon icon={social.icon} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Kolom 2: Quick Links (Menggunakan NAV_LINKS) */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary">
                            Menu Utama
                        </h4>
                        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-1">
                            {NAV_LINKS.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="inline-block transition duration-200 hover:translate-x-1 hover:text-secondary"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Kolom 3: Kontak & Dukungan */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary">
                            Hubungi Kami
                        </h4>
                        <ul className="mt-4 space-y-3.5 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <FontAwesomeIcon
                                    icon={faLocationDot}
                                    className="mt-1 shrink-0 text-gray-500"
                                />
                                <span>Jakarta, Indonesia</span>
                            </li>
                            <li>
                                <a
                                    href="mailto:support@Tokito.com"
                                    className="flex items-start gap-3 transition hover:text-secondary"
                                >
                                    <FontAwesomeIcon
                                        icon={faEnvelope}
                                        className="mt-1 shrink-0 text-gray-500"
                                    />
                                    <span className="break-all">support@Tokito.com</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+6281234567890"
                                    className="flex items-start gap-3 transition hover:text-secondary"
                                >
                                    <FontAwesomeIcon
                                        icon={faPhone}
                                        className="mt-1 shrink-0 text-gray-500"
                                    />
                                    <span>+62 812-3456-7890</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright & Bottom Note */}
                <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center text-sm text-gray-500 sm:flex-row sm:text-left">
                    <p>© 2026 Tokito. All rights reserved.</p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="#privacy" className="transition hover:text-gray-300">
                            Privacy Policy
                        </a>
                        <a href="#terms" className="transition hover:text-gray-300">
                            Terms of Service
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
}