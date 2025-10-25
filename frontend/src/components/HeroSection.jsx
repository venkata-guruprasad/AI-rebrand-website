import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <h1 className="text-5xl font-bold mb-4">Redefine Your Brand with AI</h1>
      <p className="text-lg mb-8 max-w-2xl">
        Experience the future of design and branding with intelligent, data-driven creativity.
      </p>
      <Link
        href="/services"
        className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-200 transition"
      >
        Explore Now
      </Link>
    </section>
  );
}
