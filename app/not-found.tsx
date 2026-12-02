import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen min-h-[100dvh] flex-col bg-[#F4F4F0] px-5 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-[#111111] sm:px-8 lg:px-12">
      <header className="border-b border-[#111111] pb-5">
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Pendekin URL beranda">
          <span className="font-heading flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#111111] bg-[#111111] text-base font-bold leading-none text-[#F4F4F0]">
            P
          </span>
          <span className="font-heading text-base font-bold tracking-tight">
            pendekin<span className="text-[#E63946]">.url</span>
          </span>
        </Link>
      </header>

      <div className="flex flex-1 flex-col justify-center py-12">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#E63946] sm:text-sm">
          Error — 404
        </p>
        <h1 className="font-heading mt-4 text-[clamp(2.5rem,10vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          Link
          <br />
          tidak
          <br />
          ditemukan.
        </h1>
        <p className="mt-8 max-w-md font-body text-base leading-relaxed text-[#111111]/75 sm:text-lg">
          Link yang Anda buka mungkin sudah dihapus, kedaluwarsa, atau salah ketik.
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] border border-[#111111] bg-[#111111] px-6 font-body text-sm font-semibold text-[#F4F4F0] transition-colors hover:border-[#E63946] hover:bg-[#E63946]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </main>
  );
}