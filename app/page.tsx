"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Loader2 } from "lucide-react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setShortUrl("");
    setCopied(false);

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await response.json();

      if (response.ok) {
        setShortUrl(data.shortUrl);
        setUrl("");
      } else {
        setError(data.error || "Terjadi kesalahan");
      }
    } catch {
      setError("Gagal terhubung ke server");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shortUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = shortUrl;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Gagal menyalin link");
    }
  };

  return (
    <main className="relative min-h-screen min-h-[100dvh] bg-[#F4F4F0] text-[#111111]">
      <div className="mx-auto flex min-h-screen min-h-[100dvh] w-full max-w-7xl flex-col px-5 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:px-8 lg:px-12">
        {/* Header */}
        <header className="flex items-center justify-between gap-4 border-b border-[#111111] py-5 sm:py-6">
          <a href="/" className="flex items-center gap-2.5" aria-label="Pendekin URL beranda">
            <span className="font-heading flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#111111] bg-[#111111] text-base font-bold leading-none text-[#F4F4F0]">
              P
            </span>
            <span className="font-heading text-base font-bold tracking-tight">
              pendekin<span className="text-[#E63946]">.url</span>
            </span>
          </a>
          <div className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#111111]/70 sm:flex">
            <span className="h-1.5 w-1.5 bg-[#E63946]" />
            Siap digunakan
          </div>
        </header>

        {/* Asymmetric 2-column: large typography left, form right */}
        <div className="grid flex-1 gap-10 py-10 sm:gap-14 sm:py-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20 lg:py-20">
          {/* LEFT — massive typography */}
          <section className="flex flex-col justify-center">
            <p className="mb-5 font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#E63946] sm:mb-7 sm:text-sm">
              Link shortener — gratis &amp; cepat
            </p>
            <h1 className="font-heading text-[clamp(2.5rem,9vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em]">
              Link panjang
              <br />
              jadi <span className="text-[#E63946]">pendek</span>.
            </h1>
            <p className="mt-8 max-w-md font-body text-base leading-relaxed text-[#111111]/75 sm:text-lg">
              Bagikan URL bersih dan mudah diingat. Tanpa registrasi, tanpa langkah rumit.
            </p>

            <ul className="mt-10 max-w-md border-t border-[#111111]">
              {["Gratis selamanya", "Tanpa daftar", "Proses cepat"].map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between border-b border-[#111111] py-3 font-body text-sm"
                >
                  <span>{item}</span>
                  <Check className="h-4 w-4 text-[#E63946]" strokeWidth={3} />
                </li>
              ))}
            </ul>
          </section>

          {/* RIGHT — form panel */}
          <section className="flex flex-col justify-center">
            <div className="rounded-[2px] border border-[#111111] bg-[#F4F4F0]">
              <div className="border-b border-[#111111] px-5 py-3 sm:px-6">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em]">
                  Buat link pendek
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-5 sm:p-6">
                <label
                  htmlFor="url"
                  className="mb-2 block font-body text-xs font-medium uppercase tracking-[0.12em] text-[#111111]/70"
                >
                  URL asli
                </label>
                <input
                  id="url"
                  type="url"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://contoh.com/url-panjang"
                  required
                  autoComplete="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  className="h-12 w-full rounded-[2px] border border-[#111111] bg-transparent px-3 font-body text-sm text-[#111111] outline-none placeholder:text-[#111111]/60 focus:border-[#E63946]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] border border-[#111111] bg-[#111111] px-5 font-body text-sm font-semibold text-[#F4F4F0] transition-colors hover:border-[#E63946] hover:bg-[#E63946] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                  {loading ? "Memproses..." : "Pendekkan"}
                </button>
              </form>

              {error && (
                <div
                  className="border-t border-[#E63946] px-5 py-3 font-body text-sm text-[#E63946] sm:px-6"
                  role="alert"
                >
                  {error}
                </div>
              )}

              {shortUrl && (
                <div
                  className="border-t border-[#111111] p-5 sm:p-6"
                  role="status"
                  aria-live="polite"
                >
                  <p className="mb-2 font-body text-xs font-medium uppercase tracking-[0.12em] text-[#111111]/70">
                    Link pendek Anda
                  </p>
                  <div className="flex items-stretch gap-2">
                    <a
                      href={shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 flex-1 break-all rounded-[2px] border border-[#111111] px-3 py-2.5 font-body text-sm font-semibold underline decoration-[#E63946] decoration-2 underline-offset-4"
                    >
                      {shortUrl}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#111111] bg-[#F4F4F0] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F4F4F0]"
                      title={copied ? "Link tersalin" : "Salin link"}
                      aria-label={copied ? "Link tersalin" : "Salin link"}
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                  {copied && (
                    <p className="mt-2 font-body text-xs font-medium text-[#E63946]">
                      Link tersalin.
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="flex flex-col gap-2.5 border-t border-[#111111] py-5 font-body text-xs text-[#111111]/70 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-6">
          <p className="text-pretty" suppressHydrationWarning>
            © {new Date().getFullYear()} Pendekin URL
          </p>
          <p className="text-pretty font-medium text-[#111111]">
            Sederhana. Cepat. Profesional.
          </p>
        </footer>
      </div>
    </main>
  );
}