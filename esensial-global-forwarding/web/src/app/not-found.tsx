import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { copy } from "@/content/site";

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-brand-mist px-6 py-20 text-center">
      <div className="max-w-xl">
        <p className="eyebrow justify-center">404</p>
        <h1 className="section-title">Halaman<br />tidak ditemukan.</h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-brand-steel">{copy.notFound}</p>
        <Button asChild className="mt-8"><Link href="/"><ArrowLeft className="h-4 w-4" /> Kembali ke beranda</Link></Button>
      </div>
    </main>
  );
}
