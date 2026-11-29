"use client";

import { useState } from "react";
import {
    ArrowUpRight,
    Building2,
    ShoppingBag,
    Target,
    Layers,
    Sparkles,
    SearchCheck,
    TrendingUp,
    Share2,
    BarChart3,
} from "lucide-react";

const SERVICES_CATEGORIES = [
    {
        id: "web",
        label: "Web Development",
        items: [
            {
                num: "01",
                title: "Company Profile Website",
                desc: "Website profesional untuk meningkatkan kredibilitas bisnis dan memperkenalkan brand Anda secara luas.",
                tags: ["Next.js / React", "CMS Ready", "SEO Friendly"],
                icon: Building2,
            },
            {
                num: "02",
                title: "E-Commerce / Toko Online",
                desc: "Platform belanja online lengkap dengan sistem keranjang, manajemen produk, dan integrasi pembayaran.",
                tags: ["Midtrans / Xendit", "Inventory System"],
                icon: ShoppingBag,
            },
            {
                num: "03",
                title: "Landing Page Konversi Tinggi",
                desc: "Halaman khusus yang dirancang untuk promosi produk, campaign, atau event guna mendatangkan leads.",
                tags: ["A/B Testing Ready", "Fast Load < 1s"],
                icon: Target,
            },
        ],
    },
    {
        id: "uiux",
        label: "UI/UX Design",
        items: [
            {
                num: "01",
                title: "Wireframing & Prototyping",
                desc: "Merancang kerangka dasar dan purwarupa interaktif sebelum masuk ke tahap pembuatan kode.",
                tags: ["Interactive Flow", "User Journey"],
                icon: Layers,
            },
            {
                num: "02",
                title: "User Interface (UI) Design",
                desc: "Desain visual antarmuka website atau aplikasi yang modern, elegan, dan ramah pengguna.",
                tags: ["Design System", "Figma", "Responsive"],
                icon: Sparkles,
            },
            {
                num: "03",
                title: "User Experience (UX) Audit",
                desc: "Menganalisis kenyamanan dan kemudahan navigasi produk digital Anda untuk meningkatkan retensi.",
                tags: ["Usability Report", "Conversion Fix"],
                icon: SearchCheck,
            },
        ],
    },
    {
        id: "marketing",
        label: "Digital Marketing & SEO",
        items: [
            {
                num: "01",
                title: "Search Engine Optimization (SEO)",
                desc: "Mengoptimalkan performa website agar mudah ditemukan di halaman pertama mesin pencari Google.",
                tags: ["Technical SEO", "On-Page", "Schema"],
                icon: TrendingUp,
            },
            {
                num: "02",
                title: "Social Media Management",
                desc: "Strategi pengelolaan konten kreatif dan interaksi audiens untuk membangun komunitas brand.",
                tags: ["Content Pillar", "Brand Positioning"],
                icon: Share2,
            },
            {
                num: "03",
                title: "Performance Analytics",
                desc: "Laporan dan analisis data pengunjung website secara berkala untuk mengukur efektivitas bisnis.",
                tags: ["GA4 & Tag Manager", "Conversion Tracking"],
                icon: BarChart3,
            },
        ],
    },
];

export default function ServicesSection() {
    const [activeTab, setActiveTab] = useState("web");

    const currentCategory =
        SERVICES_CATEGORIES.find((cat) => cat.id === activeTab) || SERVICES_CATEGORIES[0];

    return (
        <section
            id="services"
            className="relative bg-third px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
        >
            <div className="mx-auto max-w-6xl">
                
                {/* Centered Section Header */}
                <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center text-center sm:mb-12">
                    <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest sm:text-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        Layanan Kami
                    </div>

                    <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                        Apa Saja yang Kami Kerjakan
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed opacity-80 sm:mt-4 sm:text-base">
                        Solusi komprehensif yang dirancang khusus untuk memenuhi kebutuhan digital dan perkembangan bisnis Anda.
                    </p>
                </div>

                {/* Responsive Tab Switcher (Horizontal Scrollable on Mobile, Centered Pill on Tablet/Desktop) */}
                <div className="mb-10 flex w-full justify-start overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mb-14 sm:justify-center sm:overflow-visible sm:pb-0">
                    <div
                        role="tablist"
                        aria-label="Kategori Layanan"
                        className="mx-auto inline-flex shrink-0 items-center gap-1 rounded-2xl border border-black/15 bg-primary p-1.5 shadow-sm sm:gap-1.5"
                    >
                        {SERVICES_CATEGORIES.map((category) => {
                            const isActive = activeTab === category.id;
                            return (
                                <button
                                    key={category.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveTab(category.id)}
                                    className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] sm:min-h-[42px] sm:px-5 sm:py-2.5 sm:text-sm ${
                                        isActive
                                            ? "bg-third text-primary shadow-sm"
                                            : "text-primary opacity-65 hover:opacity-100"
                                    }`}
                                >
                                    {category.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Service Cards Grid — Uniform Default, Active Highlight on Hover */}
                <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {currentCategory.items.map((item, idx) => {
                        const Icon = item.icon;
                        const isLastOnTablet = idx === currentCategory.items.length - 1;

                        return (
                            <article
                                key={item.num}
                                className={`group relative flex h-full flex-col justify-between rounded-3xl border border-black/15 bg-primary/85 p-6 text-primary transition-all duration-300 hover:-translate-y-1.5 hover:border-black/45 hover:bg-primary hover:shadow-xl sm:p-8 ${
                                    isLastOnTablet ? "md:col-span-2 lg:col-span-1" : ""
                                }`}
                            >
                                <div>
                                    {/* Top Bar: Index & Icon */}
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-xs font-semibold uppercase tracking-widest opacity-55 transition-opacity duration-300 group-hover:opacity-100">
                                            {item.num}
                                        </span>

                                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-third/75 text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:bg-third sm:h-12 sm:w-12">
                                            <Icon size={20} className="sm:h-[22px] sm:w-[22px]" />
                                        </div>
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="mt-5 text-lg font-bold tracking-tight sm:mt-7 sm:text-xl lg:text-2xl">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2.5 text-sm leading-relaxed opacity-80 transition-opacity duration-300 group-hover:opacity-95 sm:mt-3">
                                        {item.desc}
                                    </p>
                                </div>

                                {/* Bottom Tags & Action */}
                                <div className="mt-6 border-t border-current/10 pt-4 transition-colors duration-300 group-hover:border-current/20 sm:mt-8 sm:pt-5">
                                    <div className="flex items-end justify-between gap-3 sm:items-center">
                                        <div className="flex flex-wrap gap-1.5">
                                            {item.tags.map((tag, tagIdx) => (
                                                <span
                                                    key={tagIdx}
                                                    className="rounded-full border border-current/15 px-2.5 py-0.5 text-[11px] font-medium opacity-80 transition-colors duration-300 group-hover:border-current/30 group-hover:opacity-100"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <a
                                            href="#pricing"
                                            aria-label={`Lihat paket ${item.title}`}
                                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current/20 text-primary transition-all duration-300 active:scale-95 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-third group-hover:text-primary sm:h-9 sm:w-9"
                                        >
                                            <ArrowUpRight size={16} />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}