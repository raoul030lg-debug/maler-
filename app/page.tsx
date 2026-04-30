import TrustBar from "./components/TrustBar";
import Gallery from "./components/Gallery";
import Services from "./components/Services";
import Calculator from "./components/Calculator";
import About from "./components/About";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
    <section className="relative min-h-screen w-full overflow-hidden bg-stone-50">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
      >
        <path
          d="M 0,200 Q 300,150 600,200 T 1200,200"
          fill="none"
          stroke="#EA580C"
          strokeWidth="80"
          strokeLinecap="round"
          opacity="0.08"
          className="hero-brush"
          pathLength="1"
        />
      </svg>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-start justify-center px-6 py-24 sm:px-10 lg:px-16">
        <h1 className="hero-headline max-w-4xl text-4xl font-bold leading-tight tracking-tight text-indigo-950 sm:text-5xl lg:text-6xl xl:text-7xl">
          Ihre Wohnung in 3 Tagen frisch gestrichen — von Berliner Malern
        </h1>

        <p className="hero-subheadline mt-6 max-w-2xl text-lg text-stone-600 sm:text-xl lg:text-2xl">
          Innung • 15 Jahre • 500+ Wohnungen • Kreuzberg & Umgebung
        </p>

        <div className="hero-ctas mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <a
            href="https://wa.me/4915000000000?text=Hallo%2C%20ich%20interessiere%20mich%20für%20eine%20Beratung."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-green-600 px-8 text-base font-semibold text-white shadow-lg transition-colors hover:bg-green-700 sm:text-lg"
          >
            Jetzt per WhatsApp anfragen
          </a>
          <a
            href="#kostenrechner"
            className="text-base font-medium text-stone-700 underline underline-offset-4 transition-colors hover:text-indigo-950 sm:text-lg"
          >
            Kostenrechner ↓
          </a>
        </div>
      </div>
    </section>
    <TrustBar />
    <Gallery />
    <Services />
    <Calculator />
    <About />
    <Reviews />
    <FAQ />
    <ContactForm />
    <Footer />
    </>
  );
}
