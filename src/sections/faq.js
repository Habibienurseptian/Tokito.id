"use client";

import { useState } from "react";
import { Plus, MessageCircle, ArrowUpRight } from "lucide-react";

const FAQ_ITEMS = [
    {
        id: "01",
        category: "Timeline",
        question: "Berapa lama waktu pengerjaan sebuah project website?",
        answer:
            "Waktu pengerjaan bergantung pada ruang lingkup fitur. Untuk Landing Page atau Company Profile standar berkisar antara 3–14 hari kerja, sedangkan platform E-Commerce atau aplikasi web kustom membutuhkan waktu 2–4 minggu setelah desain disetujui.",
    },
    {
        id: "02",
        category: "Tech Stack",
        question: "Teknologi apa saja yang digunakan untuk membangun website?",
        answer:
            "Kami mengandalkan ekosistem modern seperti Next.js, React, dan Tailwind CSS untuk sisi antarmuka, serta integrasi backend/CMS teruji agar website memiliki kecepatan muat optimal, skor SEO tinggi, dan keamanan yang terjaga.",
    },
    {
        id: "03",
        category: "Workflow",
        question: "Apakah saya bisa mengajukan revisi selama proses pengerjaan?",
        answer:
            "Tentu. Kami menyediakan sesi review dan revisi terstruktur pada tahap purwarupa desain (Figma) maupun versi staging sebelum peluncuran, memastikan hasil akhir selaras dengan ekspektasi dan identitas brand Anda.",
    },
    {
        id: "04",
        category: "Responsiveness",
        question: "Apakah tampilan website sudah dioptimasi untuk perangkat mobile?",
        answer:
            "Ya, seluruh proyek dikerjakan dengan pendekatan mobile-first responsive design serta diuji di berbagai ukuran layar smartphone, tablet, hingga monitor desktop beresolusi tinggi.",
    },
    {
        id: "05",
        category: "Onboarding",
        question: "Bagaimana alur untuk memulai kerja sama proyek?",
        answer:
            "Anda dapat memilih paket yang sesuai di bagian Pricing atau langsung menghubungi tim kami untuk sesi konsultasi singkat. Setelah kebutuhan dipetakan, kami akan mengirimkan proposal teknis dan estimasi jadwal kerja.",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleItem = (index) => {
        setOpenIndex((prev) => (prev === index ? -1 : index));
    };

    return (
        <section id="faq" className="relative bg-third px-6 py-24 lg:py-32">
            <div className="mx-auto max-w-4xl">
                
                {/* Vertical Editorial Header */}
                <div className="mb-12 border-b border-black/10 pb-10">
                    <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest">
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        FAQ
                    </div>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                        Pertanyaan yang sering diajukan.
                    </h2>

                    <p className="mt-4 max-w-2xl text-base leading-relaxed opacity-80">
                        Jawaban ringkas seputar durasi pengerjaan, teknologi yang kami gunakan, 
                        hingga proses kolaborasi dari awal hingga website mengudara.
                    </p>
                </div>

                {/* Vertical Accordion List */}
                <div className="space-y-4">
                    {FAQ_ITEMS.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div
                                key={item.id}
                                className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
                                    isOpen
                                        ? "border-black/30 bg-primary shadow-sm"
                                        : "border-black/10 bg-primary/70 hover:border-black/25 hover:bg-primary"
                                }`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => toggleItem(index)}
                                    className="flex w-full items-center justify-between gap-5 p-6 text-left sm:p-7"
                                >
                                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-5">
                                        <span className="font-mono text-xs font-semibold uppercase tracking-widest opacity-50">
                                            {item.id}
                                        </span>
                                        <div>
                                            <span className="mb-1 inline-block text-[11px] font-semibold uppercase tracking-widest opacity-55">
                                                {item.category}
                                            </span>
                                            <h3 className="text-base font-bold leading-snug tracking-tight sm:text-lg">
                                                {item.question}
                                            </h3>
                                        </div>
                                    </div>

                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                                            isOpen
                                                ? "rotate-45 border-black bg-black text-white"
                                                : "border-black/15 bg-black/5"
                                        }`}
                                    >
                                        <Plus size={16} />
                                    </span>
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ease-out ${
                                        isOpen
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="border-t border-black/10 px-6 pb-7 pt-4 sm:px-7 sm:pl-16">
                                            <p className="text-sm leading-relaxed opacity-80 sm:text-base">
                                                {item.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Vertical CTA Banner */}
                <div className="mt-8 flex flex-col justify-between gap-6 rounded-3xl border border-black/10 bg-primary p-7 text-primary sm:flex-row sm:items-center sm:p-8">
                    <div className="flex items-start gap-4 sm:items-center">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-third text-primary">
                            <MessageCircle size={20} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold tracking-tight sm:text-lg">
                                Masih ada pertanyaan lain?
                            </h3>
                            <p className="mt-1 text-sm opacity-75">
                                Diskusikan kebutuhan teknis proyek Anda langsung bersama tim kami.
                            </p>
                        </div>
                    </div>

                    <a
                        href="#contact"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-third px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-primary transition hover:opacity-90"
                    >
                        <span>Hubungi Kami</span>
                        <ArrowUpRight size={15} />
                    </a>
                </div>

            </div>
        </section>
    );
}