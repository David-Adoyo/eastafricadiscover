import Link from "next/link";
import { Landscape } from "@/components/Landscape";
import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative isolate min-h-[80vh] overflow-hidden bg-charcoal pt-40 pb-24 text-ivory">
      <Landscape variant="dunes" className="absolute inset-0 -z-10 h-full w-full opacity-75" />
      <Container>
        <p className="eyebrow text-ivory/80">404</p>
        <h1 className="display mt-4 max-w-3xl text-5xl sm:text-7xl">
          This track goes <em>nowhere</em>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ivory/85">The page may have moved. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/" variant="light">Home</Button>
          <Button href="/search/" variant="outline">Search</Button>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {["kenya", "tanzania", "zanzibar", "uganda", "rwanda"].map((m) => (
            <li key={m}>
              <Link href={`/${m}/`} className="underline-offset-4 hover:underline">
                {m[0].toUpperCase() + m.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
