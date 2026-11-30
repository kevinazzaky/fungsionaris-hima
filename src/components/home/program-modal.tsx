"use client";

import { useEffect, type ComponentType } from "react";
import Image from "next/image";
import Link from "@/components/ui/navigation-link";
import {
  X,
  CalendarBlank,
  Clock,
  MapPin,
  CheckCircle,
  Circle,
  ArrowSquareOut,
  Tag,
  Users,
  Check,
} from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "motion/react";

export interface ProgramItem {
  id: string;
  period?: string;
  icon: ComponentType<IconProps>;
  title: string;
  body: string;
  fullDescription?: string;
  image?: string | null;
  date?: string;
  executionDate: string;
  time?: string;
  location?: string;
  status: "open" | "closed" | "upcoming";
  statusText: string;
  gformLink?: string;
  registrationMode?: "external" | "internal";
  registrationMaxQuota?: number | null;
  extraDetails?: {
    speakers?: string[];
    price?: string;
    benefits?: string[];
    contactPerson?: string;
  };
}

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function ProgramModal({ program, onClose }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [program, onClose]);

  return (
    <AnimatePresence>
      {program && (
        <div className="program-modal-overlay fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`program-modal relative z-10 flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-2xl ${
              program.image ? "program-modal--with-poster" : ""
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela detail program kerja"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
            >
              <X size={20} weight="bold" aria-hidden="true" />
            </button>

            <div className="program-modal__content flex flex-1 flex-col">
              {program.image && (
                <figure className="program-modal__poster flex shrink-0 flex-col items-center border-b border-zinc-200 bg-zinc-50 pt-12 lg:border-b-0 lg:border-r lg:pt-0">
                  <Image
                    src={program.image}
                    alt={`Poster ${program.title}`}
                    width={1200}
                    height={1600}
                    sizes="(min-width: 1024px) 470px, (min-width: 720px) 672px, 92vw"
                    className="h-auto w-full object-contain"
                  />
                </figure>
              )}

              <div className="min-w-0 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
                <header className="flex shrink-0 items-start gap-3 px-5 pb-5 pt-6 pr-16 sm:px-8 sm:pb-6 sm:pt-8 sm:pr-16">
                  {!program.image && (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-700">
                      <program.icon size={24} weight="bold" aria-hidden="true" />
                    </div>
                  )}
                  <h2
                    id="program-modal-title"
                    className="min-w-0 text-balance font-heading text-xl font-bold leading-tight tracking-tight text-zinc-950 [overflow-wrap:anywhere] sm:text-2xl"
                  >
                    {program.title}
                  </h2>
                </header>
                <div className="program-modal__details space-y-6 px-5 pb-5 sm:px-8 sm:pb-8 lg:flex-1">
                  {/* Program Metadata Grid */}
                  <div className="grid grid-cols-1 gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/60 p-4 [overflow-wrap:anywhere] sm:grid-cols-3">
                    {/* Tanggal Eksekusi */}
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                        <CalendarBlank size={18} weight="bold" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          Tanggal Pelaksanaan
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-zinc-900">
                          {program.executionDate}
                        </p>
                      </div>
                    </div>

                    {/* Waktu / Jadwal */}
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                        <Clock size={18} weight="bold" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          Waktu
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-zinc-900">
                          {program.time || "Sesuai Jadwal"}
                        </p>
                      </div>
                    </div>

                    {/* Lokasi */}
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                        <MapPin size={18} weight="bold" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          Lokasi / Format
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-zinc-900">
                          {program.location || "Kampus Undiknas"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status Pendaftaran Banner */}
                  <div
                    className={`flex items-center gap-3 rounded-2xl border p-4 ${
                      program.status === "open"
                        ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                        : program.status === "upcoming"
                          ? "border-amber-200 bg-amber-50/70 text-amber-950"
                          : "border-zinc-200 bg-zinc-100/70 text-zinc-800"
                    }`}
                  >
                    {program.status === "open" ? (
                      <CheckCircle
                        size={22}
                        weight="fill"
                        className="shrink-0 text-emerald-600"
                      />
                    ) : program.status === "upcoming" ? (
                      <Circle
                        size={22}
                        weight="bold"
                        className="shrink-0 text-amber-600"
                      />
                    ) : (
                      <CheckCircle
                        size={22}
                        weight="fill"
                        className="shrink-0 text-zinc-500"
                      />
                    )}
                    <div>
                      <p className="text-xs font-bold">
                        {program.status === "open"
                          ? "Pendaftaran Sedang Dibuka"
                          : program.status === "upcoming"
                            ? "Pendaftaran Belum Dibuka"
                            : "Pendaftaran Telah Ditutup"}
                      </p>
                      <p className="mt-0.5 text-xs opacity-90">
                        {program.status === "open"
                          ? program.registrationMode === "internal"
                            ? program.registrationMaxQuota !== undefined &&
                              program.registrationMaxQuota !== null
                              ? `Pendaftaran peserta dibuka melalui formulir website (kuota maksimal ${program.registrationMaxQuota} peserta).`
                              : "Pendaftaran peserta dibuka melalui formulir website HIMA TI."
                            : "Pendaftaran dibuka melalui tautan formulir resmi panitia."
                          : program.status === "upcoming"
                            ? "Informasi pembukaan registrasi akan diumumkan menjelang pelaksanaan."
                            : "Kegiatan ini telah selesai dilaksanakan pada periode yang bersangkutan."}
                      </p>
                    </div>
                  </div>

                  {/* Deskripsi Lengkap */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Tentang Program Kerja
                    </h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-700">
                      {program.fullDescription || program.body}
                    </p>
                  </div>

                  {/* Extra Details (Speakers, Pricing, Benefits, Contact) */}
                  {program.extraDetails && (
                    <div className="space-y-4 rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-5">
                      {/* Speakers list */}
                      {program.extraDetails.speakers &&
                        program.extraDetails.speakers.length > 0 && (
                          <div>
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-700">
                              <Users
                                size={16}
                                weight="bold"
                                className="text-amber-600"
                              />
                              <span>Narasumber & Moderator</span>
                            </div>
                            <ul className="mt-2 space-y-1.5 text-xs text-zinc-700">
                              {program.extraDetails.speakers.map((speaker) => (
                                <li
                                  key={speaker}
                                  className="flex items-start gap-2"
                                >
                                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                                  <span>{speaker}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      {/* Pricing & Benefits */}
                      <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                        {program.extraDetails.price && (
                          <div>
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-700">
                              <Tag
                                size={16}
                                weight="bold"
                                className="text-amber-600"
                              />
                              <span>Biaya Registrasi</span>
                            </div>
                            <p className="mt-1.5 text-sm font-bold text-zinc-950">
                              {program.extraDetails.price}
                            </p>
                          </div>
                        )}

                        {program.extraDetails.contactPerson && (
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider text-zinc-700">
                              Narahubung (CP)
                            </div>
                            <p className="mt-1.5 whitespace-pre-line text-xs text-zinc-700 font-medium">
                              {program.extraDetails.contactPerson}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Benefits */}
                      {program.extraDetails.benefits &&
                        program.extraDetails.benefits.length > 0 && (
                          <div className="pt-2">
                            <div className="text-xs font-bold uppercase tracking-wider text-zinc-700">
                              Benefit Peserta
                            </div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {program.extraDetails.benefits.map((benefit) => (
                                <span
                                  key={benefit}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 shadow-2xs"
                                >
                                  <Check
                                    size={12}
                                    weight="bold"
                                    className="text-amber-600"
                                  />
                                  {benefit}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 bg-zinc-50/80 px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-500 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
              >
                Tutup
              </button>

              {program.status === "open" ? (
                program.registrationMode === "internal" ? (
                  <Link
                    href={`/program-kerja/${program.id}/daftar`}
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 text-sm font-bold text-zinc-950 shadow-sm transition-colors duration-200 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 active:scale-95"
                  >
                    Daftar Sekarang
                  </Link>
                ) : program.gformLink ? (
                  <a
                    href={program.gformLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 text-sm font-bold text-zinc-950 shadow-sm transition-colors duration-200 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 active:scale-95"
                  >
                    Daftar Sekarang
                    <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center text-xs font-semibold text-zinc-700">
                    Tautan pendaftaran belum tersedia
                  </span>
                )
              ) : program.status === "upcoming" ? (
                <span className="inline-flex items-center text-xs font-semibold text-amber-900">
                  Pendaftaran segera dibuka
                </span>
              ) : (
                <span className="inline-flex items-center text-xs font-semibold text-zinc-700">
                  Pendaftaran telah selesai
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
