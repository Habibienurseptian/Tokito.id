"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

const STANDARD_PLANS = [
    {
        id: "Starter",
        tier: "01 / Essential",
        name: "Landing Page",
        price: "Rp 1.000.000",
        unit: "mulai / project",
        timeline: "Estimasi 3–5 hari kerja",
        description:
            "Dirancang untuk validasi produk, kampanye iklan, atau profil personal dengan konversi tinggi.",
        features: [
            "1 Halaman Utama Responsif (Mobile-First)",
            "Desain Custom Modern",
            "Integrasi Direct CTA WhatsApp & Form",
            "Optimasi Kecepatan & SSL Setup",
            "1x Revisi Mayor & 2x Revisi Minor",
        ],
        popular: false,
    },
    {
        id: "Professional",
        tier: "02 / Growth",
        name: "Company Profile",
        price: "Rp 3.000.000",
        unit: "mulai / project",
        timeline: "Estimasi 7–14 hari kerja",
        description:
            "Solusi menyeluruh untuk UMKM dan perusahaan yang membutuhkan kredibilitas digital serta kemudahan update konten.",
        features: [
            "Hingga 5 Halaman Utama (Home, About, Services, dll.)",
            "Sistem UI/UX Custom & Animasi Halus",
            "CMS / Panel Admin untuk Update Konten Mandiri",
            "Optimasi Technical SEO & Google Indexing",
            "Gratis Bantuan Setup Domain & Hosting",
            "Garansi Maintenance Teknis 30 Hari",
        ],
        popular: true,
    },
];

const ENTERPRISE_PLAN = {
    id: "Enterprise",
    tier: "03 / Tailored Architecture",
    name: "Custom Web App & Sistem Internal",
    description:
        "Pembangunan aplikasi web berskala besar, platform SaaS, e-commerce kustom, atau sistem manajemen operasional dengan arsitektur database terdedikasi.",
    highlights: [
        "Halaman & Modul Tanpa Batas",
        "Integrasi Payment Gateway & REST/GraphQL API",
        "Role-Based Access & Keamanan Berlapis",
        "Dedicated Support & SLA Bulanan",
    ],
};

export default function PricingSection() {
    const [selectedPlan, setSelectedPlan] = useState("Professional");

    const handleSelectPlan = (planName) => {
        setSelectedPlan(planName);
    };

    // Kelas border & hover seragam untuk seluruh kartu
    const getCardBorderClass = (isSelected) =>
        isSelected
            ? "border-black ring-1 ring-black"
            : "border-black/15 hover:border-black/40";

    return (
        <section
            id="pricing"
            className="relative bg-third px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">
                
                {/* Editorial Split Header */}
                <div className="mb-10 grid grid-cols-1 gap-6 border-b border-black/10 pb-10 sm:mb-14 sm:gap-8 sm:pb-12 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest sm:text-xs">
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            Investasi & Paket
                        </div>
                        <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                            Struktur harga transparan sesuai fase bisnis Anda.
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        <p className="text-sm leading-relaxed opacity-80 sm:text-base">
                            Tanpa biaya tersembunyi. Pilih paket fondasi untuk peluncuran cepat, 
                            atau diskusikan arsitektur khusus untuk kebutuhan sistem yang lebih kompleks.
                        </p>
                    </div>
                </div>

                {/* Top Grid: 2 Main Fixed-Price Plans */}
                <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
                    {STANDARD_PLANS.map((plan) => {
                        const isSelected = selectedPlan === plan.id;

                        return (
                            <article
                                key={plan.id}
                                onClick={() => setSelectedPlan(plan.id)}
                                className={`group relative flex cursor-pointer flex-col justify-between rounded-3xl border bg-primary p-6 text-primary transition-all duration-300 sm:p-8 lg:p-10 ${
                                    plan.popular ? "shadow-xl" : "shadow-sm"
                                } ${getCardBorderClass(isSelected)}`}
                            >
                                <div>
                                    {/* Top Meta Row */}
                                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                                        <span className="font-mono text-xs font-semibold uppercase tracking-widest opacity-60">
                                            {plan.tier}
                                        </span>

                                        {plan.popular ? (
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-third px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary sm:px-3.5 sm:text-xs">
                                                <Sparkles size={12} />
                                                Paling Diminati
                                            </span>
                                        ) : (
                                            <span className="rounded-full border border-black/15 px-3 py-1 text-[11px] font-medium opacity-75 sm:text-xs">
                                                {plan.timeline}
                                            </span>
                                        )}
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="mt-5 text-xl font-bold tracking-tight sm:mt-6 sm:text-2xl lg:text-3xl">
                                        {plan.name}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed opacity-80 sm:mt-3 sm:text-base">
                                        {plan.description}
                                    </p>

                                    {/* Price Display */}
                                    <div className="mt-6 border-y border-current/10 py-5 sm:mt-8 sm:py-6">
                                        <div className="flex flex-wrap items-baseline gap-2">
                                            <span className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                                                {plan.price}
                                            </span>
                                            <span className="text-xs font-medium opacity-60 sm:text-sm">
                                                {plan.unit}
                                            </span>
                                        </div>
                                        {plan.popular && (
                                            <p className="mt-1.5 text-xs font-medium opacity-65">
                                                {plan.timeline}
                                            </p>
                                        )}
                                    </div>

                                    {/* Features List */}
                                    <ul className="mt-6 space-y-3 text-sm sm:mt-7 sm:space-y-3.5 sm:text-base">
                                        {plan.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <span
                                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                                        plan.popular
                                                            ? "bg-third text-primary"
                                                            : "bg-black/10"
                                                    }`}
                                                >
                                                    <Check size={12} strokeWidth={2.5} />
                                                </span>
                                                <span className="opacity-90">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Action Button */}
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelectPlan(plan.id);
                                    }}
                                    className={`mt-8 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold transition-all duration-300 active:scale-[0.99] sm:mt-10 sm:px-6 sm:py-4 ${
                                        plan.popular
                                            ? "bg-third text-primary hover:opacity-90"
                                            : "border border-black/20 bg-transparent hover:bg-black hover:text-white"
                                    }`}
                                >
                                    <span>
                                        {isSelected
                                            ? `Konsultasi Paket ${plan.name}`
                                            : `Pilih ${plan.name}`}
                                    </span>
                                    <ArrowUpRight
                                        size={17}
                                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </button>
                            </article>
                        );
                    })}
                </div>

                {/* Bottom Wide Banner: Custom / Enterprise Tier */}
                <article
                    onClick={() => setSelectedPlan(ENTERPRISE_PLAN.id)}
                    className={`group mt-5 cursor-pointer rounded-3xl border bg-primary p-6 text-primary shadow-sm transition-all duration-300 sm:mt-6 sm:p-8 lg:mt-8 lg:p-10 ${getCardBorderClass(
                        selectedPlan === ENTERPRISE_PLAN.id
                    )}`}
                >
                    <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
                        
                        {/* Left Info */}
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest opacity-60">
                                <span>{ENTERPRISE_PLAN.tier}</span>
                            </div>

                            <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl lg:text-3xl">
                                {ENTERPRISE_PLAN.name}
                            </h3>

                            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed opacity-80 sm:mt-3 sm:text-base">
                                {ENTERPRISE_PLAN.description}
                            </p>

                            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2">
                                {ENTERPRISE_PLAN.highlights.map((item, index) => (
                                    <div key={index} className="flex items-start gap-2.5 text-sm">
                                        <Check size={15} className="mt-0.5 shrink-0 opacity-75" />
                                        <span className="opacity-90">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right CTA Area */}
                        <div className="flex flex-col justify-between gap-5 border-t border-black/10 pt-6 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col lg:items-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-right">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-widest opacity-60">
                                    Penawaran Khusus
                                </span>
                                <p className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                                    Custom Quote
                                </p>
                                <p className="mt-1 text-xs opacity-70">
                                    Disesuaikan dengan kompleksitas fitur & integrasi
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectPlan(ENTERPRISE_PLAN.id);
                                }}
                                className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-2xl border border-black/20 px-5 py-3.5 text-sm font-semibold transition-all duration-300 active:scale-[0.99] hover:bg-black hover:text-white sm:w-auto sm:px-6 sm:py-4"
                            >
                                <span>Jadwalkan Diskusi Teknis</span>
                                <ArrowUpRight
                                    size={17}
                                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </button>
                        </div>

                    </div>
                </article>

            </div>
        </section>
    );
}