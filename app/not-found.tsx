import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 pt-20">
        <div className="relative text-center max-w-xl">
          {/* Glow accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6542] opacity-10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#EFD6AC] opacity-10 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="h-[1px] w-8 bg-[#FF6542]" />
              <span className="text-[#EFD6AC] font-bold uppercase tracking-[0.2em] text-xs">
                Page Not Found
              </span>
              <span className="h-[1px] w-8 bg-[#FF6542]" />
            </div>

            <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter text-[#FF6542] mb-4">
              404
            </h1>

            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-4">
              This page stepped out
              <br />
              for the weekend
            </h2>

            <p className="text-sm text-[#EFD6AC]/70 leading-relaxed mb-8">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved. The party, however, is still on.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                asChild
                className="rounded-full bg-[#FF6542] hover:bg-[#FF6542]/80 text-white font-bold h-12 px-8"
              >
                <Link href="/">Back to Home</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-[#FF6542] text-[#FF6542] hover:bg-[#FF6542] hover:text-white h-12 px-8"
              >
                <Link href="/tickets">Get Tickets</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
