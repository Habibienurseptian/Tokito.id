"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Code2,
    Users,
    Sparkles,
    ShieldCheck,
} from "lucide-react";

const FEATURES = [
    {
        id: "01",
        tag: "Engineering",
        title: "Kolaborasi Tim Solid",
        description:
            "Dikerjakan langsung oleh engineer dan desainer berpengalaman untuk memastikan arsitektur kode yang bersih, skalabel, dan mudah dipelihara.",
        highlight: "Clean Code & Agile Workflow",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
        icon: Users,
    },
    {
        id: "02",
        tag: "Architecture",
        title: "Teknologi Modern",
        description:
            "Memanfaatkan ekosistem terkini seperti Next.js, React, dan Tailwind CSS demi kecepatan muat kilat dan SEO optimal.",
        highlight: "Next.js & Tailwind Stack",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
        icon: Code2,
    },
    {
        id: "03",
        tag: "Partnership",
        title: "Fokus pada Dampak Klien",
        description:
            "Bukan sekadar vendor, kami menjadi mitra strategis melalui konsultasi terarah dan maintenance berkelanjutan.",
        highlight: "Dedicated Consultation",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
        icon: Sparkles,
    },
    {
        id: "04",
        tag: "Reliability",
        title: "Keamanan & Skalabilitas",
        description:
            "Infrastruktur cloud teroptimasi dengan proteksi SSL, backup rutin, dan arsitektur yang siap tumbuh seiring lonjakan trafik bisnis Anda.",
        highlight: "99.9% Uptime & SSL Ready",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
        icon: ShieldCheck,
    },
];

const STUDIO_HIGHLIGHTS = [
    { value: "99%", label: "Skor Performa Web" },
    { value: "100%", label: "Custom & Tanpa Template" },
    { value: "< 2 Jam", label: "Respon Dukungan Teknis" },
];

export default function AboutSection() {
    const scrollRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const goToSlide = useCallback((index) => {
        const normalizedIndex = (index + FEATURES.length) % FEATURES.length;
        setActiveIndex(normalizedIndex);

        if (scrollRef.current && window.innerWidth < 1024) {
            const container = scrollRef.current;
            const targetCard = container.children[normalizedIndex];
            if (targetCard) {
                container.scrollTo({
                    left: targetCard.offsetLeft - container.offsetLeft,
                    behavior: "smooth",
                });
            }
        }
    }, []);

    const handleMobileScroll = () => {
        if (!scrollRef.current || window.innerWidth >= 1024) return;
        const { scrollLeft, firstElementChild } = scrollRef.current;
        const cardWidth = firstElementChild?.clientWidth || 300;
        const index = Math.round(scrollLeft / (cardWidth + 16));
        setActiveIndex(Math.min(Math.max(index, 0), FEATURES.length - 1));
    };

    // Auto-slide aktif di Mobile, Tablet, maupun Desktop
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            goToSlide(activeIndex + 1);
        }, 4000);

        return () => clearInterval(interval);
    }, [activeIndex, isPaused, goToSlide]);

    // Urutkan kartu untuk desktop: kartu aktif di posisi utama, sisanya berurutan di kanan
    const featuredCard = FEATURES[activeIndex];
    const queueCards = [
        ...FEATURES.slice(activeIndex + 1),
        ...FEATURES.slice(0, activeIndex),
    ];

    return (
        <section
            id="about"
            className="relative bg-third px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">
                
                {/* Asymmetric Editorial Header */}
                <div className="mb-10 grid grid-cols-1 gap-6 border-b border-black/10 pb-10 sm:mb-14 sm:gap-8 sm:pb-12 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest sm:text-xs">
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            About Us
                        </div>
                        <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                            Membangun fondasi digital yang presisi untuk pertumbuhan bisnis.
                        </h2>
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                        <p className="text-sm leading-relaxed opacity-80 sm:text-base">
                            Kami adalah studio teknologi yang berfokus pada pengembangan web berkinerja tinggi. 
                            Membantu bisnis dan UMKM bertransformasi digital dengan standar rekayasa modern dan estetika yang matang.
                        </p>

                        {/* Studio Highlights Strip */}
                        <div className="grid grid-cols-3 gap-3 border-t border-black/10 pt-4">
                            {STUDIO_HIGHLIGHTS.map((stat, idx) => (
                                <div key={idx}>
                                    <p className="text-lg font-extrabold tracking-tight sm:text-xl">
                                        {stat.value}
                                    </p>
                                    <p className="mt-0.5 text-[11px] leading-snug opacity-70 sm:text-xs">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Carousel Controls (Mobile, Tablet & Desktop) */}
                        <div className="flex items-center justify-between pt-1">
                            <div className="flex items-center gap-2">
                                {FEATURES.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => goToSlide(idx)}
                                        aria-label={`Slide ${idx + 1}`}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                            activeIndex === idx
                                                ? "w-7 bg-current"
                                                : "w-1.5 bg-current opacity-25 hover:opacity-50"
                                        }`}
                                    />
                                ))}
                            </div>

                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => goToSlide(activeIndex - 1)}
                                    aria-label="Sebelumnya"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition active:scale-95 hover:bg-black hover:text-white"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => goToSlide(activeIndex + 1)}
                                    aria-label="Selanjutnya"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition active:scale-95 hover:bg-black hover:text-white"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* MOBILE & TABLET (< lg): Full-Bleed Auto-Slide Snap Carousel */}
                <div
                    ref={scrollRef}
                    onScroll={handleMobileScroll}
                    onTouchStart={() => setIsPaused(true)}
                    onTouchEnd={() => setIsPaused(false)}
                    className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 lg:hidden"
                >
                    {FEATURES.map((item) => {
                        const Icon = item.icon;
                        return (
                            <article
                                key={item.id}
                                className="group relative flex min-h-[430px] min-w-[85vw] snap-center flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-primary p-6 sm:min-h-[470px] sm:min-w-[400px] sm:p-8"
                            >
                                <div className="absolute inset-0">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />
                                </div>

                                <div className="relative z-10 flex items-center justify-between gap-4 text-white">
                                    <div className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-900 backdrop-blur-md">
                                        <span>{item.id}</span>
                                        <span className="opacity-40">/</span>
                                        <span>{item.tag}</span>
                                    </div>

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                                        <Icon size={18} />
                                    </div>
                                </div>

                                <div className="relative z-10 mt-8 text-white">
                                    <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                                        {item.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-3.5 text-xs font-semibold uppercase tracking-wider">
                                        <span>{item.highlight}</span>
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30">
                                            <ArrowUpRight size={15} />
                                        </span>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* DESKTOP (lg+): Auto-Rotating Spotlight Bento Grid */}
                <div
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className="hidden lg:grid lg:grid-cols-12 lg:gap-6"
                >
                    {/* Left Active Spotlight Card (6 Columns) */}
                    <article
                        key={featuredCard.id}
                        className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-black/15 bg-primary shadow-lg transition-all duration-500 lg:col-span-6"
                    >
                        <div className="relative h-80 overflow-hidden">
                            <img
                                src={featuredCard.image}
                                alt={featuredCard.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-900 backdrop-blur-md">
                                <span>{featuredCard.id}</span>
                                <span className="opacity-40">/</span>
                                <span>{featuredCard.tag}</span>
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-9">
                            <div>
                                <h3 className="text-2xl font-bold tracking-tight">
                                    {featuredCard.title}
                                </h3>
                                <p className="mt-3 max-w-xl text-base leading-relaxed opacity-80">
                                    {featuredCard.description}
                                </p>
                            </div>

                            <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-5 text-xs font-semibold uppercase tracking-wider">
                                <span>{featuredCard.highlight}</span>
                                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-transform duration-300 group-hover:rotate-45">
                                    <ArrowUpRight size={15} />
                                </span>
                            </div>
                        </div>
                    </article>

                    {/* Right Rotating Queue Stack (6 Columns) */}
                    <div className="flex flex-col gap-5 lg:col-span-6">
                        {queueCards.map((item) => {
                            const Icon = item.icon;
                            const originalIndex = FEATURES.findIndex((f) => f.id === item.id);

                            return (
                                <article
                                    key={item.id}
                                    onClick={() => goToSlide(originalIndex)}
                                    className="group flex flex-1 cursor-pointer items-center gap-6 rounded-3xl border border-black/10 bg-primary p-6 transition-all duration-300 hover:border-black/35 hover:shadow-md"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest opacity-60">
                                            <span>{item.id}</span>
                                            <span>—</span>
                                            <span>{item.tag}</span>
                                        </div>

                                        <h3 className="mt-2 text-lg font-bold tracking-tight">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed opacity-80">
                                            {item.description}
                                        </p>

                                        <div className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider opacity-65">
                                            <Icon size={14} />
                                            <span>{item.highlight}</span>
                                        </div>
                                    </div>

                                    <div className="h-28 w-32 shrink-0 overflow-hidden rounded-2xl">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}