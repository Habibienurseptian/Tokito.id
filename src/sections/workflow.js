"use client";

import { useState } from "react";
import { MessageSquare, PenTool, Code2, Rocket, CheckCircle2 } from "lucide-react";

const WORKFLOW_STEPS = [
    {
        step: "01",
        phase: "Discovery",
        title: "Konsultasi & Analisis Kebutuhan",
        description:
            "Diskusi mendalam mengenai tujuan bisnis, fitur utama, target audiens, serta penyusunan estimasi waktu dan anggaran yang transparan.",
        deliverable: "Project Brief & Estimasi Timeline",
        icon: MessageSquare,
    },
    {
        step: "02",
        phase: "Blueprint",
        title: "Desain UI/UX & Perencanaan",
        description:
            "Menyusun struktur halaman (wireframe) dan purwarupa desain interaktif agar alur pengguna serta tampilan visual sesuai ekspektasi sebelum masuk tahap koding.",
        deliverable: "Interactive Figma Prototype",
        icon: PenTool,
    },
    {
        step: "03",
        phase: "Engineering",
        title: "Pengembangan & Integrasi",
        description:
            "Transformasi desain menjadi kode bersih menggunakan stack modern seperti Next.js, React, dan Tailwind CSS dengan optimasi kecepatan serta responsivitas.",
        deliverable: "Staging Link & Clean Source Code",
        icon: Code2,
    },
    {
        step: "04",
        phase: "Deployment",
        title: "Pengujian & Peluncuran",
        description:
            "Audit performa, pengujian lintas perangkat, publikasi ke server produksi, serta panduan pengelolaan agar tim Anda siap beroperasi.",
        deliverable: "Live Production & Dokumentasi",
        icon: Rocket,
    },
];

export default function WorkflowSection() {
    const [activeStep, setActiveStep] = useState(0);

    return (
        <section
            id="workflow"
            className="relative bg-third px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-12">
                    
                    {/* Left Column: Sticky Editorial Header */}
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-28">
                            <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest sm:text-xs">
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                Alur Kerja
                            </div>

                            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                                Proses terstruktur dari ide hingga rilis.
                            </h2>

                            <p className="mt-4 text-sm leading-relaxed opacity-80 sm:mt-5 sm:text-base">
                                Setiap tahapan dirancang transparan dengan target hasil yang terukur—memastikan 
                                proyek selesai tepat waktu tanpa kejutan di tengah jalan.
                            </p>

                            {/* Active Step Summary Box (Visible on Desktop) */}
                            <div className="mt-8 hidden rounded-3xl border border-black/10 bg-primary p-7 text-primary lg:mt-10 lg:block">
                                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest opacity-60">
                                    <span>Output Tahap {WORKFLOW_STEPS[activeStep].step}</span>
                                    <span>{WORKFLOW_STEPS[activeStep].phase}</span>
                                </div>
                                <div className="mt-4 flex items-center gap-3">
                                    <CheckCircle2 size={20} className="shrink-0" />
                                    <p className="text-base font-semibold">
                                        {WORKFLOW_STEPS[activeStep].deliverable}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Responsive Vertical Timeline */}
                    <div className="lg:col-span-7">
                        <div className="flex flex-col">
                            {WORKFLOW_STEPS.map((item, index) => {
                                const Icon = item.icon;
                                const isActive = activeStep === index;
                                const isLast = index === WORKFLOW_STEPS.length - 1;

                                return (
                                    <div
                                        key={item.step}
                                        onMouseEnter={() => setActiveStep(index)}
                                        onClick={() => setActiveStep(index)}
                                        className="group relative flex gap-4 sm:gap-6"
                                    >
                                        {/* Left Track: Icon Node + Perfectly Centered Connector Line */}
                                        <div className="relative flex flex-col items-center">
                                            <div
                                                className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 sm:h-12 sm:w-12 ${
                                                    isActive
                                                        ? "scale-105 border-black bg-primary text-primary shadow-md"
                                                        : "border-black/15 bg-primary/80 text-primary group-hover:border-black/40"
                                                }`}
                                            >
                                                <Icon size={19} className="sm:h-5 sm:w-5" />
                                            </div>

                                            {/* Connector Line (Hidden on last step) */}
                                            {!isLast && (
                                                <div
                                                    aria-hidden="true"
                                                    className={`my-2 w-[2px] flex-1 rounded-full transition-colors duration-300 ${
                                                        index < activeStep
                                                            ? "bg-black/60"
                                                            : "bg-black/15 group-hover:bg-black/30"
                                                    }`}
                                                />
                                            )}
                                        </div>

                                        {/* Right Content Card */}
                                        <div
                                            className={`flex-1 cursor-pointer rounded-3xl border p-5 transition-all duration-300 sm:p-7 ${
                                                !isLast ? "mb-5 sm:mb-6" : ""
                                            } ${
                                                isActive
                                                    ? "border-black/30 bg-primary text-primary shadow-sm"
                                                    : "border-black/10 bg-primary/70 text-primary hover:border-black/25 hover:bg-primary"
                                            }`}
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="text-[11px] font-bold uppercase tracking-widest opacity-55 sm:text-xs">
                                                    Step {item.step} — {item.phase}
                                                </span>
                                                <span className="font-mono text-xs font-semibold opacity-40 sm:text-sm">
                                                    /{item.step}
                                                </span>
                                            </div>

                                            <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight sm:text-xl lg:text-2xl">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-sm leading-relaxed opacity-80 sm:mt-2.5 sm:text-base">
                                                {item.description}
                                            </p>

                                            {/* Deliverable Pill */}
                                            <div className="mt-4 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-black/10 bg-third/65 px-3.5 py-1.5 text-xs font-medium sm:mt-5 sm:rounded-full">
                                                <span className="opacity-60">Deliverable:</span>
                                                <span className="font-semibold">{item.deliverable}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}