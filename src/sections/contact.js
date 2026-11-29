"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";

const CONTACT_EMAIL = "hello@example.com";
const WHATSAPP_NUMBER = "6281234567890"; // Sesuaikan dengan nomor WhatsApp bisnis

export default function ContactSection() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            window.location.href = `mailto:${CONTACT_EMAIL}`;
        }
    };

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Halo, saya tertarik mendiskusikan rencana pembuatan website untuk bisnis saya."
    )}`;

    return (
        <section
            id="contact"
            className="relative bg-third px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
        >
            <div className="mx-auto max-w-6xl">
                
                {/* Main Closing CTA Surface */}
                <div className="relative overflow-hidden rounded-3xl border border-black/15 bg-primary px-5 py-10 text-primary shadow-xl sm:rounded-[2rem] sm:px-10 sm:py-14 md:px-12 lg:px-16 lg:py-20">
                    
                    <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
                        
                        {/* Left Column: Editorial Headline & Availability */}
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 rounded-full border border-current/15 bg-third/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest sm:px-4 sm:text-xs">
                                <span className="relative flex h-2 w-2 shrink-0">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                </span>
                                <span>Open for New Projects</span>
                            </div>

                            <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:mt-6 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                                Siap mewujudkan ide digital Anda bersama kami?
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-80 sm:mt-5 sm:text-base lg:text-lg">
                                Punya rencana proyek, butuh estimasi anggaran, atau sekadar ingin berdiskusi 
                                seputar pengembangan web? Tim kami siap membantu merumuskan solusi terbaik.
                            </p>
                        </div>

                        {/* Right Column: Action Channels */}
                        <div className="flex w-full flex-col gap-3 sm:gap-3.5 lg:col-span-5">
                            {/* Primary CTA: WhatsApp Direct */}
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl bg-third px-4 py-3.5 text-sm font-semibold text-primary transition-all duration-300 active:scale-[0.99] hover:opacity-90 sm:px-6 sm:py-4 sm:text-base"
                            >
                                <span className="flex min-w-0 items-center gap-3">
                                    <MessageCircle size={19} className="shrink-0" />
                                    <span className="truncate">Diskusi via WhatsApp</span>
                                </span>
                                <ArrowUpRight
                                    size={18}
                                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </a>

                            {/* Secondary CTA: Email Link */}
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="group flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border border-current/20 px-4 py-3.5 text-sm font-semibold transition-all duration-300 active:scale-[0.99] hover:border-current/45 hover:bg-third/10 sm:px-6 sm:py-4 sm:text-base"
                            >
                                <span className="flex min-w-0 items-center gap-3">
                                    <Mail size={19} className="shrink-0" />
                                    <span className="truncate">{CONTACT_EMAIL}</span>
                                </span>
                                <ArrowUpRight
                                    size={18}
                                    className="shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                />
                            </a>

                            {/* Utility: Copy Email Button (Touch-Friendly on Mobile) */}
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="mt-1 inline-flex min-h-[36px] w-full items-center justify-center gap-2 rounded-xl border border-current/10 px-3 py-2 text-xs font-medium opacity-75 transition active:scale-[0.99] hover:opacity-100 sm:w-auto sm:self-start sm:border-none sm:px-2 sm:py-1 lg:self-end"
                            >
                                {copied ? (
                                    <>
                                        <Check size={14} className="shrink-0 text-emerald-500" />
                                        <span>Alamat email berhasil disalin</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy size={14} className="shrink-0" />
                                        <span>Salin alamat email</span>
                                    </>
                                )}
                            </button>
                        </div>

                    </div>

                    {/* Bottom Meta Strip */}
                    <div className="mt-10 flex flex-col justify-between gap-2.5 border-t border-current/10 pt-5 text-xs opacity-65 sm:mt-12 sm:flex-row sm:items-center sm:gap-4 sm:pt-6">
                        <span>Respon rata-rata di bawah 2 jam pada hari kerja (Senin – Sabtu).</span>
                        <span className="font-mono text-[11px] uppercase tracking-wider sm:text-xs">
                            Konsultasi Awal Gratis • Tanpa Komitmen
                        </span>
                    </div>

                </div>

            </div>
        </section>
    );
}