import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-4xl font-bold tracking-tight">SygnApp</h1>
      <p className="text-lg opacity-80">
        Une application pour vous aprendre la langue des signes. 
      </p>
      <Link href="/lesson" className="inline-block rounded border px-4 py-2">
        Commencer maintenant ! 
      </Link>
    </section>
  );
}
