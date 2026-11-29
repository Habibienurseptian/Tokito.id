"use client";

import { useState, useRef } from "react";
import HeroOne from "../assets/hero1.jpg";
import HeroTwo from "../assets/hero2.jpg";
import HeroThree from "../assets/hero3.jpg";

const CLIENTS = [
    "TechCorp",
    "InnovateLab",
    "FutureMedia",
    "DevStudio",
    "NextGen",
    "CloudScale",
    "CyberTech",
];

const INITIAL_CARDS = [
    {
        id: 1,
        src: HeroOne,
        alt: "Creative Technology",
        tag: "CREATIVE TECHNOLOGY",
        title: "Build Your Future.",
    },
    {
        id: 2,
        src: HeroTwo,
        alt: "Digital Development",
        tag: "ENGINEERING",
        title: "Development",
    },
    {
        id: 3,
        src: HeroThree,
        alt: "Creative Design",
        tag: "UI/UX STUDIO",
        title: "Creative Design",
    },
];

export default function HeroSection() {
    const [cards, setCards] = useState(INITIAL_CARDS);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [isSlipping, setIsSlipping] = useState(false);

    const startPos = useRef({ x: 0, y: 0 });
    const hasDragged = useRef(false);

    // Pindahkan kartu teratas ke urutan paling bawah
    const slipCardToBottom = (directionX = 1) => {
        if (isSlipping) return;
        setIsSlipping(true);
        setIsDragging(false);

        setDragOffset({ x: directionX * 220, y: 80 });

        setTimeout(() => {
            setCards((prev) => [...prev.slice(1), prev[0]]);
            setDragOffset({ x: 0, y: 0 });
            setIsSlipping(false);
        }, 280);
    };

    const handlePointerDown = (e, index) => {
        if (index !== 0 || isSlipping) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        startPos.current = { x: e.clientX, y: e.clientY };
        hasDragged.current = false;
        setIsDragging(true);
    };

    const handlePointerMove = (e, index) => {
        if (!isDragging || index !== 0) return;
        const dx = e.clientX - startPos.current.x;
        const dy = e.clientY - startPos.current.y;

        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
            hasDragged.current = true;
        }

        setDragOffset({ x: dx, y: dy });
    };

    const handlePointerUp = (e, index) => {
        if (!isDragging || index !== 0) return;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
        }
        setIsDragging(false);

        const distance = Math.hypot(dragOffset.x, dragOffset.y);

        // Jika digeser cukup jauh (> 75px) atau diklik singkat -> slip ke bawah
        if (distance > 75 || !hasDragged.current) {
            const dir = dragOffset.x < 0 ? -1 : 1;
            slipCardToBottom(dir);
        } else {
            setDragOffset({ x: 0, y: 0 });
        }
    };

    return (
        <section
            id="home"
            className="relative mx-auto min-h-dvh max-w-7xl overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-20 md:pt-24 lg:px-8"
        >
            {/* MAIN HERO */}
            <div className="relative grid grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-12 lg:gap-10">
                
                {/* LEFT CONTENT */}
                <div className="relative z-10 lg:col-span-7">
                    {/* Badge */}
                    <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-slate-500 px-3.5 py-1.5 backdrop-blur-md sm:mb-6 sm:gap-3 sm:px-4 sm:py-2">
                        <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-secondary" />
                        <span className="text-[11px] font-semibold tracking-widest text-primary sm:text-xs">
                            DIGITAL CREATIVE SOLUTION
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-primary sm:text-5xl">
                        Membangun Masa Depan Digital Bersama{" "}
                        <span className="font-extrabold text-primary">
                            Tokito<span className="text-green-600">.</span>
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-secondary sm:mt-7 sm:text-lg">
                        Kami adalah tim profesional yang berfokus menghadirkan
                        solusi web development modern, inovatif, dan berstandar
                        tinggi untuk mengembangkan bisnis Anda.
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9">
                        <a
                            href="#contact"
                            className="btn-primary group inline-flex w-full items-center justify-center gap-3 rounded-bl-2xl rounded-br-md rounded-tl-md rounded-tr-2xl px-7 py-4 font-semibold text-secondary transition-all duration-300 hover:-translate-y-1 hover:bg-third hover:text-primary sm:w-auto"
                        >
                            Hubungi Kami
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </a>
                    </div>

                    {/* Summary Information */}
                    <div className="mt-10 grid grid-cols-3 gap-3 border-t border-slate-500/30 pt-6 sm:mt-12 sm:gap-5 sm:pt-7">
                        <div className="flex flex-col gap-1.5 sm:gap-2">
                            <span className="text-lg font-bold text-primary sm:text-2xl">
                                App
                            </span>
                            <span className="text-xs font-medium text-secondary sm:text-sm">
                                Modern Development
                            </span>
                        </div>

                        <div className="flex flex-col gap-1.5 sm:gap-2">
                            <span className="text-lg font-bold text-primary sm:text-2xl">
                                Creative
                            </span>
                            <span className="text-xs font-medium text-secondary sm:text-sm">
                                Innovative Solutions
                            </span>
                        </div>

                        <div className="flex flex-col gap-1.5 sm:gap-2">
                            <span className="text-lg font-bold text-primary sm:text-2xl">
                                Quality
                            </span>
                            <span className="text-xs font-medium text-secondary sm:text-sm">
                                Professional Results
                            </span>
                        </div>
                    </div>
                </div>

                {/* RIGHT IMAGE SHOWCASE (INTERACTIVE SLIP CARDS) */}
                <div className="relative mx-auto w-full max-w-sm select-none sm:max-w-md lg:col-span-5 lg:max-w-lg">
                    <div className="relative flex h-[380px] w-full items-center justify-center sm:h-[450px] lg:h-[520px]">
                        {cards.map((card, index) => {
                            const isTop = index === 0;

                            const stackTransforms = [
                                // Index 0 (Kartu Teratas)
                                {
                                    transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${dragOffset.x * 0.05}deg) scale(${isSlipping ? 0.9 : 1})`,
                                    zIndex: isSlipping ? 5 : 30,
                                    opacity: isSlipping ? 0.35 : 1,
                                },
                                // Index 1 (Kartu Kedua — bersiap naik)
                                {
                                    transform: `translate3d(14px, 12px, 0) rotate(4deg) scale(${isDragging || isSlipping ? 0.98 : 0.95})`,
                                    zIndex: 20,
                                    opacity: 1,
                                },
                                // Index 2 (Kartu Paling Bawah)
                                {
                                    transform: `translate3d(-14px, 22px, 0) rotate(-4deg) scale(${isDragging || isSlipping ? 0.94 : 0.9})`,
                                    zIndex: 10,
                                    opacity: 0.9,
                                },
                            ];

                            const currentStyle = stackTransforms[index] || stackTransforms[2];

                            return (
                                <div
                                    key={card.id}
                                    onPointerDown={(e) => handlePointerDown(e, index)}
                                    onPointerMove={(e) => handlePointerMove(e, index)}
                                    onPointerUp={(e) => handlePointerUp(e, index)}
                                    onPointerCancel={(e) => handlePointerUp(e, index)}
                                    style={{
                                        transform: currentStyle.transform,
                                        zIndex: currentStyle.zIndex,
                                        opacity: currentStyle.opacity,
                                        transition:
                                            isDragging && isTop
                                                ? "none"
                                                : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease",
                                    }}
                                    className={`group absolute w-[82%] touch-none sm:w-[80%] ${
                                        isTop
                                            ? "cursor-grab active:cursor-grabbing"
                                            : "pointer-events-none"
                                    }`}
                                >
                                    <div className="overflow-hidden rounded-2xl border bg-third p-2 shadow-2xl sm:rounded-3xl sm:p-3">
                                        <div className="relative h-[280px] overflow-hidden rounded-xl sm:h-[350px] sm:rounded-2xl lg:h-[400px]">
                                            <img
                                                src={card.src?.src || card.src}
                                                alt={card.alt}
                                                draggable={false}
                                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                            />

                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                                            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
                                                {card.tag && (
                                                    <p className="text-[10px] font-semibold tracking-[0.25em] text-third sm:text-xs sm:tracking-[0.3em]">
                                                        {card.tag}
                                                    </p>
                                                )}
                                                <p className="mt-1.5 text-base font-semibold text-secondary sm:mt-2 sm:text-lg">
                                                    {card.title}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Dot Indicator & Petunjuk Geser */}
                    <div className="mt-2 flex items-center justify-center gap-3">
                        <div className="flex items-center gap-1.5">
                            {INITIAL_CARDS.map((item) => {
                                const isActive = cards[0].id === item.id;
                                return (
                                    <span
                                        key={item.id}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                            isActive ? "w-5 bg-primary" : "w-1.5 bg-primary/30"
                                        }`}
                                    />
                                );
                            })}
                        </div>
                        <span className="text-[11px] font-medium tracking-wider text-secondary opacity-75">
                            Geser atau ketuk kartu
                        </span>
                    </div>
                </div>
            </div>

            {/* CLIENT MARQUEE */}
            <div className="mt-16 border-t border-slate-800/80 pt-8 sm:mt-24 sm:pt-10">
                <p className="text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-primary sm:text-xs sm:tracking-[0.3em]">
                    Trusted By Innovative Companies
                </p>

                <div className="relative mt-7 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] sm:mt-9">
                    {/* Marquee Track */}
                    <div className="flex w-max shrink-0 animate-marquee items-center gap-10 pr-10 sm:gap-16 sm:pr-16">
                        {[...CLIENTS, ...CLIENTS].map((client, index) => (
                            <span
                                key={index}
                                className="whitespace-nowrap text-base font-bold tracking-wide text-primary transition-colors duration-300 hover:text-secondary sm:text-lg"
                            >
                                {client}
                            </span>
                        ))}
                    </div>

                    {/* Duplicate Track */}
                    <div
                        aria-hidden="true"
                        className="flex w-max shrink-0 animate-marquee items-center gap-10 pr-10 sm:gap-16 sm:pr-16"
                    >
                        {[...CLIENTS, ...CLIENTS].map((client, index) => (
                            <span
                                key={index}
                                className="whitespace-nowrap text-base font-bold tracking-wide text-primary transition-colors duration-300 hover:text-secondary sm:text-lg"
                            >
                                {client}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}